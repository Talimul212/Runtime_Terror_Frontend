import type { Metadata } from "next";
import { ClockIcon } from "@heroicons/react/24/solid";
import {
  AcademicCapIcon,
  ArrowTopRightOnSquareIcon,
  BanknotesIcon,
  BriefcaseIcon,
  CalendarDaysIcon,
  MapPinIcon,
} from "@heroicons/react/16/solid";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ApplySteps from "@/components/listing/ApplySteps";
import JobDescription from "@/components/listing/JobDescription";
import JobItem from "@/components/listing/JobItem";
import JobLogo from "@/components/listing/JobLogo";
import JobMatchPanel from "@/components/listing/JobMatchPanel";
import ReportButton from "@/components/listing/ReportButton";
import ShareButton from "@/components/listing/ShareButton";
import { getJob, getResources, searchJobs } from "@/lib/data";
import {
  daysUntil,
  formatDate,
  formatSalary,
  summary,
  timeAgo,
} from "@/lib/format";
import { getLang, getT } from "@/lib/i18n/server";
import { fieldLook } from "@/lib/look";
import { fieldPhoto } from "@/lib/photos";
import { sameSkillKey } from "@/lib/skills";

/** Search pages of real job boards. */
const jobBoards = (title: string) => {
  // "(Entry Level)" and similar notes only make the search worse.
  const q = encodeURIComponent(title.replace(/\(.*?\)/g, "").trim());
  return [
    {
      name: "LinkedIn",
      url: `https://www.linkedin.com/jobs/search/?keywords=${q}&location=Bangladesh`,
    },
    { name: "BDjobs", url: `https://bdjobs.com/h/jobs?txtsearch=${q}` },
    {
      name: "Glassdoor",
      url: `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${q}`,
    },
  ];
};

export async function generateMetadata({
  params,
}: PageProps<"/job/[id]">): Promise<Metadata> {
  const { id } = await params;
  const job = await getJob(id);
  if (!job) return { title: "Job not found" };

  const place = [job.company, job.location].filter(Boolean).join(", ");
  return {
    title: place ? `${job.title} at ${place}` : job.title,
    description: summary(
      job.description ||
        `${job.title}. Required skills: ${job.requiredSkills.join(", ")}`,
    ),
    alternates: { canonical: `/job/${id}` },
    // Google should show the original of a copied job, and no sample jobs.
    robots: { index: Boolean(job.url) && !job.source, follow: true },
  };
}

export default async function Page({ params }: PageProps<"/job/[id]">) {
  const { id } = await params;
  const [t, lang, job, { items: courses }] = await Promise.all([
    getT(),
    getLang(),
    getJob(id),
    getResources(),
  ]);
  if (!job) notFound();

  // Similar jobs: the same field, without this one.
  const similar = job.category
    ? (await searchJobs({ category: job.category, limit: "5" })).items
        .filter((item) => item._id !== job._id)
        .slice(0, 4)
    : [];
  const skills = job.requiredSkills.map((skill) => ({
    skill,
    courses: courses
      .filter(({ relatedSkills }) =>
        relatedSkills.some(
          (item) => sameSkillKey(item) === sameSkillKey(skill),
        ),
      )
      .sort((a, b) => a.cost.localeCompare(b.cost)) // free ones first
      .slice(0, 2)
      .map(({ _id, title, platform, type, cost, url }) => ({
        _id,
        title,
        platform,
        type,
        cost,
        url,
      })),
  }));

  const closed = Boolean(job.expiresAt && new Date(job.expiresAt) < new Date());
  const { icon: FieldIcon, tone } = fieldLook(job.category);
  const daysLeft = job.expiresAt ? daysUntil(job.expiresAt) : null;
  const salary = job.salary && formatSalary(job.salary, t, lang);
  const posted = job.postedAt ?? job.createdAt;
  const facts = [
    { icon: BriefcaseIcon, text: t(job.jobType) },
    {
      icon: MapPinIcon,
      text: [...new Set([job.location, job.workMode])]
        .map((place) => t(place))
        .join(", "),
    },
    { icon: AcademicCapIcon, text: t(job.experienceLevel) },
    { icon: BanknotesIcon, text: salary },
    { icon: CalendarDaysIcon, text: posted && timeAgo(posted, t) },
  ];

  return (
    <>
      <header className="relative isolate overflow-hidden bg-brand-deep text-white">
        <Image
          src={fieldPhoto(job.category)}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 animate-settle object-cover"
          preload
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep via-brand-deep/90 to-brand/45 max-md:to-brand-deep/80" />
        <FieldIcon
          aria-hidden
          className="absolute -right-16 -bottom-24 -z-10 size-96 text-white/15"
        />
        <div className="wrap py-10 sm:py-16">
          <Link
            href="/jobs"
            className="font-bold text-sun underline-offset-4 hover:underline"
          >
            {t("All jobs")}
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <JobLogo
              job={job}
              className="size-22 border-4 border-white shadow-lift sm:size-28"
            />
            <div className="min-w-0 flex-1 basis-72">
              <h1 className="text-3xl wrap-anywhere sm:text-5xl">
                {job.title}
              </h1>
              <p className="mt-2 text-xl text-white/90">{job.company}</p>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-2">
              {facts.map(
                ({ icon: Icon, text }) =>
                  text && (
                    <li
                      key={text}
                      className={`flex min-h-10 items-center gap-2 rounded-xl px-3.5 font-bold ${
                        text === salary
                          ? "bg-sun text-night"
                          : "bg-white/15 text-white backdrop-blur-sm"
                      }`}
                    >
                      <Icon className="size-4" aria-hidden />
                      {text}
                    </li>
                  ),
              )}
            </ul>
            <ShareButton title={`${job.title}, ${job.company}`} />
          </div>
        </div>
      </header>
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <article className="min-w-0">
          <JobMatchPanel key={id} jobId={id} items={skills} />

          {job.description && (
            <section className="panel mt-6 rounded-3xl p-6 sm:p-8" lang="en">
              <h2 className="mb-4 text-2xl" lang={lang}>
                {t("About the job")}
              </h2>
              <JobDescription text={job.description} />
            </section>
          )}
          {!closed && (
            <div className="mt-6">
              <ApplySteps />
            </div>
          )}
        </article>

        <aside className="panel order-first h-fit overflow-hidden rounded-3xl lg:sticky lg:top-32 lg:order-none">
          {!closed && daysLeft !== null && (
            <p
              // The day can change between the server and the browser.
              suppressHydrationWarning
              className={`flex items-center gap-3 px-6 py-4 font-bold ${
                daysLeft <= 7 ? "bg-coral text-white" : "bg-leaf text-white"
              }`}
            >
              <ClockIcon className="size-6 shrink-0" aria-hidden />
              {daysLeft === 0
                ? t("Last day to apply")
                : t(
                    daysLeft === 1
                      ? "{count} day left to apply"
                      : "{count} days left to apply",
                    { count: daysLeft },
                  )}
            </p>
          )}
          <div className="p-6">
            <dl className="space-y-4">
              {[
                [t("Salary"), salary],
                [t("Job type"), t(job.jobType)],
                [t("Work mode"), t(job.workMode)],
                [t("Experience"), t(job.experienceLevel)],
                [t("Field"), job.category && t(job.category)],
                [t("Posted"), posted && formatDate(posted, lang)],
                [t("Closes"), job.expiresAt && formatDate(job.expiresAt, lang)],
              ].map(
                ([label, value]) =>
                  value && (
                    <div key={label} className="flex justify-between gap-4">
                      <dt className="text-muted">{label}</dt>
                      <dd className="text-right font-medium">{value}</dd>
                    </div>
                  ),
              )}
            </dl>
            <hr className="my-6 border-line" />
            {closed ? (
              <p className="font-bold">{t("This job is closed.")}</p>
            ) : job.url ? (
              <>
                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-sun min-h-13 w-full text-lg"
                >
                  {job.source
                    ? t("Apply on {site}", { site: job.source })
                    : t("Apply on the company site")}
                  <ArrowTopRightOnSquareIcon className="size-4" aria-hidden />
                </a>
                <p className="mt-3 text-sm text-muted">
                  {job.source &&
                    `${t("Source: {site}.", { site: job.source })} `}
                  {t("Never pay money to get a job.")}{" "}
                  <Link href="/blog/avoid-job-scams" className="link">
                    {t("Check for scams")}
                  </Link>
                </p>
              </>
            ) : (
              <>
                <p className="text-sm text-muted">
                  {t(
                    "This is a sample listing. Look for real openings like it on:",
                  )}
                </p>
                <ul className="mt-3 space-y-2">
                  {jobBoards(job.title).map(({ name, url }) => (
                    <li key={name}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-quiet w-full"
                      >
                        {name}
                        <ArrowTopRightOnSquareIcon
                          className="size-4"
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <ReportButton kind="job" id={id} />
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="bg-brand-soft py-14">
          <div className="wrap">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 text-3xl">
                <span
                  className={`grid size-12 place-items-center rounded-2xl ${tone}`}
                >
                  <FieldIcon className="size-6" aria-hidden />
                </span>
                {t("Similar jobs")}
              </h2>
              <Link
                href={`/jobs?category=${encodeURIComponent(job.category!)}`}
                className="btn btn-primary"
              >
                {t("See all")}
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {similar.map((item) => (
                <JobItem key={item._id} job={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
