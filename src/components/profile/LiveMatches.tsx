"use client";

import { LightBulbIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useEffect, useState } from "react";
import JobLogo from "@/components/listing/JobLogo";
import MatchRing from "@/components/ui/MatchRing";
import { tryMatch } from "@/lib/api";
import { useT } from "@/lib/i18n/client";
import type { TryMatch } from "@/lib/types";

interface Props {
  skills: string[];
  onAdd: (skill: string) => void;
}

/** The backend compares at most this many skills here. */
const MAX_SKILLS = 20;
const WAIT_MS = 400;

/** Shows at once what a new skill brings, also before it is saved. */
const LiveMatches = ({ skills, onAdd }: Props) => {
  const t = useT();
  const [result, setResult] = useState<TryMatch | null>(null);
  const key = JSON.stringify(skills.slice(0, MAX_SKILLS));

  useEffect(() => {
    let active = true;
    const asked: string[] = JSON.parse(key);
    // Wait until the user stops clicking.
    const timer = setTimeout(() => {
      if (asked.length === 0) {
        setResult(null);
        return;
      }
      tryMatch(asked)
        .then((answer) => active && setResult(answer))
        // This panel is an extra. The form works without it.
        .catch(() => active && setResult(null));
    }, WAIT_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [key]);

  const next = result?.nextSkill;
  return (
    <section
      aria-live="polite"
      className="overflow-hidden rounded-3xl bg-night text-white"
    >
      <div className="p-6">
        <p
          key={result?.total}
          className="animate-pop font-display text-6xl leading-none font-extrabold text-sun"
        >
          {t("{count}", { count: result?.total ?? 0 })}
        </p>
        <h2 className="mt-2 text-2xl">{t("jobs ask for these skills")}</h2>
        {!result && (
          <p className="mt-2 text-white/80">
            {t("Add a skill and watch the number grow.")}
          </p>
        )}
        <ul className="mt-4 space-y-2">
          {result?.jobs.slice(0, 3).map(({ job, percent }) => (
            <li
              key={job._id}
              className="group relative flex items-center gap-3 rounded-2xl bg-white p-3 text-ink"
            >
              <JobLogo job={job} className="size-10 rounded-xl" />
              <Link
                href={`/job/${job._id}`}
                className="line-clamp-2 min-w-0 flex-1 text-sm leading-snug font-bold group-hover:text-brand after:absolute after:inset-0"
              >
                {job.title}
              </Link>
              <MatchRing percent={percent} className="size-12 text-xs" />
            </li>
          ))}
        </ul>
      </div>
      {next && (
        <button
          type="button"
          onClick={() => onAdd(next.skill)}
          className="flex w-full items-center gap-3 bg-sun p-5 text-left text-night transition-colors hover:bg-sun-strong"
        >
          <LightBulbIcon className="size-7 shrink-0" aria-hidden />
          <span>
            <span className="block font-bold">
              {t("Try adding {skill}.", { skill: next.skill })}
            </span>
            <span className="text-sm">
              {t("{count} of these jobs ask for it too.", {
                count: next.count,
              })}
            </span>
          </span>
        </button>
      )}
    </section>
  );
};

export default LiveMatches;
