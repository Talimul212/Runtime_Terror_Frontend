"use client";

import { CheckCircleIcon, PlusCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useEffect, useState } from "react";
import CourseLinks from "@/components/ui/CourseLinks";
import MatchRing from "@/components/ui/MatchRing";
import ProgressRing from "@/components/ui/ProgressRing";
import SkillChips from "@/components/ui/SkillChips";
import { getJobMatch } from "@/lib/api";
import { useT } from "@/lib/i18n/client";
import type { Course, JobMatchDetails } from "@/lib/types";
import { useAppSelector } from "@/store";

type SkillCourses = { skill: string; courses: Course[] }[];

const LearnList = ({ items }: { items: SkillCourses }) => {
  const t = useT();
  return (
    <ul className="space-y-4">
      {items.map(({ skill, courses }) => (
        <li key={skill} className="grid gap-1.5 sm:grid-cols-[11rem_1fr]">
          <span className="font-bold">{skill}</span>
          {courses.length > 0 ? (
            <CourseLinks courses={courses} />
          ) : (
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${skill} for beginners`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              {t("Find a video on YouTube")}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
};

/** A visitor taps the skills they have, and sees courses for the other ones. */
const GuestCheck = ({ items }: { items: SkillCourses }) => {
  const t = useT();
  const [have, setHave] = useState<string[]>([]);
  const missing = items.filter(({ skill }) => !have.includes(skill));

  return (
    <section className="panel rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-6">
        <div className="min-w-0 flex-1 basis-72">
          <h2 className="text-2xl">
            {t("Which of these skills do you have?")}
          </h2>
          <p className="mt-1 mb-4 text-muted">
            {t("Tap them to see how close you are.")}
          </p>
          <div className="flex flex-wrap gap-2">
            {items.map(({ skill }) => {
              const active = have.includes(skill);
              const Icon = active ? CheckCircleIcon : PlusCircleIcon;
              return (
                <button
                  key={skill}
                  onClick={() =>
                    setHave(
                      active
                        ? have.filter((item) => item !== skill)
                        : [...have, skill],
                    )
                  }
                  aria-pressed={active}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-line px-3.5 font-bold transition hover:border-leaf aria-pressed:border-leaf aria-pressed:bg-leaf-soft aria-pressed:text-leaf"
                >
                  <Icon className="size-5" aria-hidden />
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
        <ProgressRing
          value={have.length}
          max={items.length}
          label={t("You have {done} of {total} skills", {
            done: have.length,
            total: items.length,
          })}
          className="size-28"
        >
          <span className="text-2xl">
            {t("{done}/{total}", { done: have.length, total: items.length })}
          </span>
        </ProgressRing>
      </div>
      <p className="mt-5 rounded-xl bg-brand-soft p-4">
        <Link href="/register" className="link">
          {t("Create a free account")}
        </Link>{" "}
        {t("to get your full match % for every job.")}
      </p>
      {missing.length > 0 && (
        <div className="mt-6 border-t border-line pt-5">
          <h3 className="mb-3 text-lg">{t("Learn what is missing")}</h3>
          <LearnList items={missing} />
        </div>
      )}
    </section>
  );
};

interface Props {
  jobId: string;
  /** The skills of the job, with courses from our list */
  items: SkillCourses;
}

/** The skills of a job. A logged-in user also sees the match, and how to close the gap. */
const JobMatchPanel = ({ jobId, items }: Props) => {
  const t = useT();
  const token = useAppSelector((state) => state.auth.token);
  const [match, setMatch] = useState<JobMatchDetails | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!token) return;
    let active = true;
    getJobMatch(jobId)
      .then((result) => active && setMatch(result))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [jobId, token]);

  if (!token) return <GuestCheck items={items} />;
  return (
    <>
      {match && (
        <section className="panel mb-6 flex rounded-3xl flex-wrap items-center gap-x-8 gap-y-5 p-6 sm:p-8">
          <MatchRing percent={match.percent} className="size-28 text-2xl" />
          <div className="min-w-0 flex-1 basis-64">
            <h2 className="mb-4 text-2xl">{t("Your match")}</h2>
            <dl className="space-y-3">
              {match.parts.map(({ name, points, max }) => (
                <div key={name}>
                  <div className="flex justify-between gap-3 text-sm">
                    <dt className="font-bold">{t(name)}</dt>
                    <dd>
                      {t("{done} of {total}", { done: points, total: max })}
                    </dd>
                  </div>
                  <div aria-hidden className="mt-1.5 h-2 rounded-r bg-canvas">
                    <div
                      style={{ width: `${(points / max) * 100}%` }}
                      className="h-full rounded-r bg-leaf-bright"
                    />
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="panel rounded-3xl p-6 sm:p-8">
        <h2 className="mb-4 text-2xl">{t("Skills you need")}</h2>
        <SkillChips
          skills={items.map(({ skill }) => skill)}
          matched={match?.matchedSkills}
        />
        {failed && !match && (
          <p className="mt-3 text-sm text-muted">
            {t("Your match could not be loaded.")}
          </p>
        )}
        {match && match.missing.length > 0 && (
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="mb-3 text-lg">{t("Still to learn")}</h3>
            <LearnList items={match.missing} />
          </div>
        )}
      </section>
    </>
  );
};

export default JobMatchPanel;
