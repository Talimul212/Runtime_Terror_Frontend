"use client";

import {
  ArrowRightIcon,
  LightBulbIcon,
  PlusIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import JobLogo from "@/components/listing/JobLogo";
import MatchRing from "@/components/ui/MatchRing";
import { errorMessage, tryMatch } from "@/lib/api";
import { useT } from "@/lib/i18n/client";
import { sameSkillKey } from "@/lib/skills";
import type { TryMatch } from "@/lib/types";

interface Props {
  /** The skills that most jobs ask for */
  popular: string[];
  /** Computed on the server, so the list is never empty at the start */
  start: { skills: string[]; result: TryMatch | null };
}

const MAX_SKILLS = 20;

/** Pick skills and see real matches at once, without an account. */
const SkillPicker = ({ popular, start }: Props) => {
  const t = useT();
  const [options, setOptions] = useState([
    ...new Set([...start.skills, ...popular]),
  ]);
  const [chosen, setChosen] = useState(start.skills);
  const [result, setResult] = useState(start.result);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Only the answer to the last click counts.
  const lastAsk = useRef(0);

  const choose = async (skills: string[]) => {
    const ask = ++lastAsk.current;
    setChosen(skills);
    setError("");
    if (skills.length === 0) {
      setResult(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const answer = await tryMatch(skills);
      if (ask === lastAsk.current) setResult(answer);
    } catch (reason) {
      if (ask === lastAsk.current) setError(errorMessage(reason));
    }
    if (ask === lastAsk.current) setLoading(false);
  };

  const toggle = (skill: string) =>
    void choose(
      chosen.includes(skill)
        ? chosen.filter((item) => item !== skill)
        : [...chosen, skill].slice(-MAX_SKILLS),
    );

  const add = (name: string) => {
    const known = options.find(
      (item) => sameSkillKey(item) === sameSkillKey(name),
    );
    if (!known) setOptions([...options, name]);
    if (!chosen.includes(known ?? name)) toggle(known ?? name);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("skill")).trim();
    if (name) add(name);
    e.currentTarget.reset();
  };

  return (
    <section className="wrap py-20">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-lift lg:grid-cols-[1fr_1.1fr]">
        <div className="bg-sun p-6 text-night sm:p-10">
          <h2 className="text-4xl sm:text-5xl">{t("What can you do?")}</h2>
          <p className="mt-3 text-lg">
            {t(
              "Tap your skills. Your matches change at once, no account needed.",
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {options.map((skill) => (
              <button
                key={skill}
                onClick={() => toggle(skill)}
                aria-pressed={chosen.includes(skill)}
                className="min-h-10 rounded-xl bg-white px-3.5 font-bold transition hover:-translate-y-0.5 aria-pressed:bg-night aria-pressed:text-white"
              >
                {skill}
              </button>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="mt-6 flex gap-2">
            <input
              name="skill"
              maxLength={60}
              aria-label={t("Another skill")}
              placeholder={t("Another skill")}
              className="field border-white"
            />
            <button
              type="submit"
              className="btn shrink-0 bg-night text-white hover:bg-brand"
            >
              <PlusIcon className="size-5" aria-hidden />
              {t("Add")}
            </button>
          </form>
        </div>

        <div className="flex flex-col p-6 sm:p-10">
          <h3
            aria-live="polite"
            className="font-display text-2xl font-extrabold sm:text-3xl"
          >
            {chosen.length === 0
              ? t("Tap a skill to start")
              : result
                ? t("{count} jobs ask for your skills", { count: result.total })
                : t("Looking for jobs...")}
          </h3>
          {error && (
            <p role="alert" className="mt-3 font-bold text-danger">
              {t(error)}
            </p>
          )}
          <ul
            aria-busy={loading}
            className={`mt-4 divide-y divide-line transition-opacity ${loading ? "opacity-50" : ""}`}
          >
            {result?.jobs.slice(0, 4).map(({ job, percent, matchedSkills }) => (
              <li
                key={job._id}
                className="group relative flex animate-rise items-center gap-4 py-3.5"
              >
                <JobLogo job={job} className="size-12" />
                <div className="min-w-0 flex-1">
                  <p className="leading-snug font-bold group-hover:text-brand">
                    <Link
                      href={`/job/${job._id}`}
                      className="after:absolute after:inset-0"
                    >
                      {job.title}
                    </Link>
                  </p>
                  <p className="text-sm text-muted">{job.company}</p>
                  <p className="text-sm font-bold text-leaf">
                    {t("Matches")}: {matchedSkills.join(", ")}
                  </p>
                </div>
                <MatchRing percent={percent} className="size-14 text-sm" />
              </li>
            ))}
          </ul>
          {result?.nextSkill && (
            <button
              onClick={() => add(result.nextSkill!.skill)}
              className="mt-4 flex items-center gap-3 rounded-2xl bg-sun-soft p-4 text-left transition-colors hover:bg-sun"
            >
              <LightBulbIcon className="size-6 shrink-0" aria-hidden />
              <span>
                <span className="font-bold">
                  {t("Try adding {skill}.", { skill: result.nextSkill.skill })}
                </span>{" "}
                {t("{count} of these jobs ask for it too.", {
                  count: result.nextSkill.count,
                })}
              </span>
            </button>
          )}
          <div className="mt-auto pt-6">
            <Link href="/register" className="btn btn-primary w-full text-lg">
              {t("Save my skills and see every match")}
              <ArrowRightIcon className="size-5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillPicker;
