import { CheckCircleIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import student from "@/assets/photos/student.jpg";
import JobLogo from "@/components/listing/JobLogo";
import CountUp from "@/components/ui/CountUp";
import { getLang, getT } from "@/lib/i18n/server";
import type { Job } from "@/lib/types";
import SearchBar from "./SearchBar";

const quickLinks = [
  { name: "Internships", href: "/jobs?jobType=Internship" },
  { name: "Full-time jobs", href: "/jobs?jobType=Full-time" },
  { name: "Freelance", href: "/jobs?jobType=Freelance" },
  { name: "Free courses in Bangla", href: "/resources?language=Bangla" },
];

interface Props {
  fields: string[];
  /** A real job for the card on the photo */
  job?: Job;
  /** Real numbers from the database */
  stats: { value: number; label: string }[];
}

const Hero = async ({ fields, job, stats }: Props) => {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-brand-deep via-brand-strong to-brand text-white">
      <div className="wrap grid gap-x-10 pt-12 lg:grid-cols-[1.15fr_1fr] lg:pt-16">
        <div className="relative z-10 lg:pb-14">
          <h1 className="animate-rise text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">
            {t("Get hired for the")}{" "}
            <span className="text-sun">{t("skills you have")}</span>
          </h1>
          <p className="mt-5 max-w-xl animate-rise text-lg text-white/90 [animation-delay:100ms] sm:text-xl">
            {t(
              "Real internships and first jobs you can do from Bangladesh. See which ones match your skills, and learn what is missing for free.",
            )}
          </p>
          {/* Wider than its column, so it reaches over the photo */}
          <div className="mt-8 animate-rise [animation-delay:200ms] lg:-mr-24">
            <SearchBar fields={fields} />
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {quickLinks.map(({ name, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex min-h-10 items-center rounded-xl border border-white/35 px-4 text-sm font-bold transition-colors hover:bg-white hover:text-brand"
                >
                  {t(name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto mt-10 h-96 w-full max-w-md self-end sm:h-[30rem] lg:mt-0 lg:h-[36rem]">
          {/* Yellow and teal arms of the logo around the photo */}
          <div className="absolute bottom-0 left-0 h-[72%] w-1/3 rounded-tl-full bg-sun" />
          <div className="absolute right-0 bottom-0 h-[72%] w-1/3 rounded-tr-full bg-leaf-bright" />
          <div className="absolute inset-x-[11%] top-0 bottom-0 overflow-hidden rounded-t-full border-8 border-b-0 border-white">
            <Image
              src={student}
              alt={t("A student with books, standing in a classroom")}
              fill
              sizes="(min-width: 1024px) 400px, 80vw"
              className="object-cover object-[50%_0%]"
              preload
            />
          </div>
          {job && (
            <Link
              href={`/job/${job._id}`}
              className="absolute right-0 bottom-6 w-60 animate-float rounded-2xl bg-white p-4 text-ink shadow-lift hover:text-brand sm:-right-4"
            >
              <span className="flex items-center gap-3">
                <JobLogo job={job} className="size-11" />
                <span className="min-w-0">
                  <span className="line-clamp-2 leading-tight font-bold">
                    {job.title}
                  </span>
                  <span className="block truncate text-sm text-muted">
                    {job.company}
                  </span>
                </span>
              </span>
              {job.requiredSkills.slice(0, 2).map((skill) => (
                <span
                  key={skill}
                  className="mt-2 flex items-center gap-1.5 text-sm font-bold text-leaf"
                >
                  <CheckCircleIcon className="size-5 shrink-0" aria-hidden />
                  {skill}
                </span>
              ))}
            </Link>
          )}
        </div>
      </div>

      <dl className="relative z-10 bg-night/95">
        <div className="wrap grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex items-baseline gap-3">
              <dd className="font-display text-4xl font-extrabold text-sun">
                <CountUp value={value} lang={lang} />
              </dd>
              <dt className="font-medium">{t(label)}</dt>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
};

export default Hero;
