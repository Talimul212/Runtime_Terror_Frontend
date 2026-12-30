"use client";

import {
  AcademicCapIcon,
  BanknotesIcon,
  MapPinIcon,
} from "@heroicons/react/16/solid";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import MatchRing from "@/components/ui/MatchRing";
import SkillChips from "@/components/ui/SkillChips";
import { formatSalary, isNew, timeAgo } from "@/lib/format";
import { useLang, useT } from "@/lib/i18n/client";
import { translateReason } from "@/lib/i18n/translate";
import { fieldLook, typeTone } from "@/lib/look";
import type { Job } from "@/lib/types";
import JobLogo from "./JobLogo";

interface Props {
  job: Job;
  /** Given for a logged-in user: the match and the reasons. */
  percent?: number;
  matchedSkills?: string[];
  reasons?: string[];
}

const MAX_SKILLS = 5;

const JobItem = ({ job, percent, matchedSkills, reasons }: Props) => {
  const t = useT();
  const lang = useLang();
  const places = [...new Set([job.location, job.workMode])];
  const { icon: FieldIcon, tone } = fieldLook(job.category);

  return (
    <article className="panel group relative flex flex-col overflow-hidden rounded-3xl transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lift">
      {/* The colour and icon of the field, so a list is easy to scan */}
      <div
        className={`relative flex h-20 items-start justify-end gap-1.5 overflow-hidden p-3 ${tone}`}
      >
        <FieldIcon
          aria-hidden
          className="absolute -bottom-7 left-1/2 size-28 opacity-15 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        />
        {job.postedAt && isNew(job.postedAt) && (
          <span
            // The day can change between the server and the browser.
            suppressHydrationWarning
            className="relative rounded-lg bg-white px-2.5 py-1 text-sm font-bold text-coral"
          >
            {t("New")}
          </span>
        )}
        <span
          className={`relative rounded-lg px-2.5 py-1 text-sm font-bold ${typeTone[job.jobType]}`}
        >
          {t(job.jobType)}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5">
        <div className="relative -mt-9 mb-3 flex items-end justify-between gap-3">
          <JobLogo
            job={job}
            className="size-18 border-4 border-surface shadow-card"
          />
          {percent !== undefined && (
            <span className="rounded-full bg-surface p-1">
              <MatchRing percent={percent} />
            </span>
          )}
        </div>
        <h3 className="text-lg leading-snug wrap-anywhere group-hover:text-brand">
          {/* The link covers the whole card */}
          <Link
            href={`/job/${job._id}`}
            className="after:absolute after:inset-0"
          >
            {job.title}
          </Link>
        </h3>
        <p className="font-medium text-muted">{job.company}</p>

        <ul className="mt-3 mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-muted">
          {places.map((place) => (
            <li key={place} className="flex items-center gap-1">
              <MapPinIcon className="size-4 text-brand" aria-hidden />
              {t(place)}
            </li>
          ))}
          <li className="flex items-center gap-1">
            <AcademicCapIcon className="size-4 text-brand" aria-hidden />
            {t(job.experienceLevel)}
          </li>
          {job.salary && (
            <li className="flex items-center gap-1 font-bold text-leaf">
              <BanknotesIcon className="size-4" aria-hidden />
              {formatSalary(job.salary, t, lang)}
            </li>
          )}
        </ul>

        <SkillChips
          skills={job.requiredSkills.slice(0, MAX_SKILLS)}
          matched={matchedSkills}
          more={job.requiredSkills.length - MAX_SKILLS}
        />

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
            {reasons ? (
              <p className="text-sm font-bold text-leaf">
                {reasons
                  .map((reason) => translateReason(t, reason))
                  .join(" · ")}
              </p>
            ) : (
              <p className="text-sm text-muted" suppressHydrationWarning>
                {job.postedAt
                  ? timeAgo(job.postedAt, t)
                  : !job.url && t("Sample listing")}
              </p>
            )}
            <span className="flex shrink-0 items-center gap-2 font-bold text-brand">
              {t("View job")}
              <span className="grid size-8 place-items-center rounded-full bg-brand-soft transition-colors group-hover:bg-brand group-hover:text-white">
                <ArrowRightIcon className="size-4" aria-hidden />
              </span>
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default JobItem;
