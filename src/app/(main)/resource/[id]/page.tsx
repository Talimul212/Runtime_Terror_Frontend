import type { Metadata } from "next";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/16/solid";
import {
  BriefcaseIcon,
  UserPlusIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { notFound } from "next/navigation";
import JobItem from "@/components/listing/JobItem";
import ReportButton from "@/components/listing/ReportButton";
import ResourceItem from "@/components/listing/ResourceItem";
import ShareButton from "@/components/listing/ShareButton";
import VideoPlayer from "@/components/listing/VideoPlayer";
import SkillChips from "@/components/ui/SkillChips";
import { getResource, getResources, searchJobs } from "@/lib/data";
import { formatLength, summary } from "@/lib/format";
import { getT } from "@/lib/i18n/server";
import { courseCover, fieldLook, youtubeId } from "@/lib/look";

export async function generateMetadata({
  params,
}: PageProps<"/resource/[id]">): Promise<Metadata> {
  const { id } = await params;
  const resource = await getResource(id);
  if (!resource) return { title: "Resource not found" };

  return {
    title: resource.title,
    description: summary(
      resource.description ||
        `${resource.title} on ${resource.platform} (${resource.cost}). Learn ${resource.relatedSkills.join(", ")}.`,
    ),
    alternates: { canonical: `/resource/${id}` },
  };
}

export default async function Page({ params }: PageProps<"/resource/[id]">) {
  const { id } = await params;
  const [t, resource, all] = await Promise.all([
    getT(),
    getResource(id),
    getResources(),
  ]);
  if (!resource) notFound();

  const skill = resource.relatedSkills[0];
  const jobs = skill
    ? (await searchJobs({ search: skill, limit: "3" })).items
    : [];
  // Other courses for the same skills come before those of the same field.
  const shared = (item: typeof resource) =>
    item.relatedSkills.filter((name) => resource.relatedSkills.includes(name))
      .length;
  const related = all.items
    .filter(
      (item) =>
        item._id !== id &&
        (shared(item) > 0 || item.category === resource.category),
    )
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, 4);

  const cover = courseCover(resource);
  const youtube = youtubeId(resource.url);
  const { icon: Icon, tone } = fieldLook(resource.category);

  const nextSteps = [
    {
      icon: WrenchScrewdriverIcon,
      text: "Build one small thing with what you learned.",
      href: "/blog/close-a-skill-gap",
    },
    {
      icon: UserPlusIcon,
      text: "Add the skill and the project to your profile.",
      href: "/profile/skills",
    },
    {
      icon: BriefcaseIcon,
      text: "Look at the jobs that ask for it, and apply.",
      href: skill ? `/jobs?search=${encodeURIComponent(skill)}` : "/jobs",
    },
  ];

  return (
    <>
      <header className="relative isolate overflow-hidden bg-night text-white">
        {/* The cover itself, blurred, gives each course its own colour */}
        {cover && (
          <img
            src={cover}
            alt=""
            className="absolute inset-0 -z-20 size-full scale-125 object-cover opacity-70 blur-3xl"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-night/70" />
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-[1.35fr_1fr] lg:py-14">
          <div
            className={`relative grid aspect-video place-items-center overflow-hidden rounded-3xl shadow-lift ring-4 ring-white/15 ${tone}`}
          >
            {youtube ? (
              <VideoPlayer title={resource.title} cover={cover} {...youtube} />
            ) : cover ? (
              <img
                src={cover}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <>
                <Icon
                  className="absolute -right-10 -bottom-12 size-72 opacity-15"
                  aria-hidden
                />
                <span className="px-8 text-center font-display text-4xl font-extrabold">
                  {resource.platform}
                </span>
              </>
            )}
          </div>
          <div>
            <Link
              href="/resources"
              className="font-bold text-sun underline-offset-4 hover:underline"
            >
              {t("All courses")}
            </Link>
            <h1 className="mt-3 text-3xl wrap-anywhere sm:text-4xl">
              {resource.title}
            </h1>
            <p className="mt-2 text-lg text-white/85">
              {resource.author ?? resource.platform}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 font-bold">
              <li className="rounded-xl bg-sun px-3.5 py-2 text-night">
                {t(resource.cost)}
              </li>
              {[
                t(resource.type),
                resource.language && t(resource.language),
                resource.minutes && formatLength(resource.minutes, t),
              ].map(
                (text) =>
                  text && (
                    <li
                      key={text}
                      className="rounded-xl bg-white/15 px-3.5 py-2"
                    >
                      {text}
                    </li>
                  ),
              )}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary min-h-13 px-6 text-lg"
              >
                {t("Open on {site}", { site: resource.platform })}
                <ArrowTopRightOnSquareIcon className="size-4" aria-hidden />
              </a>
              <ShareButton title={resource.title} />
            </div>
          </div>
        </div>
      </header>

      <div className="wrap grid gap-6 py-12 lg:grid-cols-[1fr_1.35fr]">
        <section className="panel rounded-3xl p-6 sm:p-8">
          <h2 className="mb-3 text-2xl">{t("What you will learn")}</h2>
          {resource.description && (
            <p className="mb-5 leading-relaxed whitespace-pre-line">
              {resource.description}
            </p>
          )}
          <SkillChips skills={resource.relatedSkills} />
        </section>
        <section className="rounded-3xl bg-sun-soft p-6 sm:p-8">
          <h2 className="mb-5 text-2xl">{t("After this course")}</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {nextSteps.map(({ icon: StepIcon, text, href }) => (
              <li
                key={text}
                className="group relative rounded-2xl bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-sun text-night transition-transform group-hover:scale-110">
                  <StepIcon className="size-6" aria-hidden />
                </span>
                <Link
                  href={href}
                  className="leading-snug font-bold group-hover:text-brand after:absolute after:inset-0"
                >
                  {t(text)}
                </Link>
              </li>
            ))}
          </ol>
          <ReportButton kind="resource" id={resource._id} />
        </section>
      </div>

      {jobs.length > 0 && (
        <section className="bg-brand-soft py-14">
          <div className="wrap">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-3xl">
                {t("Jobs that ask for {skill}", { skill: skill! })}
              </h2>
              <Link
                href={`/jobs?search=${encodeURIComponent(skill!)}`}
                className="btn btn-primary"
              >
                {t("See all")}
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <JobItem key={job._id} job={job} matchedSkills={[skill!]} />
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="wrap py-14">
          <h2 className="mb-6 text-3xl">{t("More courses like this")}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ResourceItem key={item._id} resource={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
