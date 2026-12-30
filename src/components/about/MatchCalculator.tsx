"use client";

import { useState } from "react";
import ProgressRing from "@/components/ui/ProgressRing";
import { useT } from "@/lib/i18n/client";
import { EXPERIENCE_LEVELS } from "@/lib/options";

const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Git"];
/** Level of the job in the example */
const JOB_LEVEL = EXPERIENCE_LEVELS.indexOf("Junior");

/** Shows the rules at work. The numbers are the same as in job.match.ts of the backend. */
const MatchCalculator = () => {
  const t = useT();
  const [skills, setSkills] = useState(["HTML", "CSS"]);
  const [level, setLevel] = useState(0);
  const [track, setTrack] = useState(true);

  const parts = [
    {
      name: "Skills",
      points: Math.round((skills.length / SKILLS.length) * 70),
      max: 70,
    },
    {
      name: "Experience level",
      points: level >= JOB_LEVEL ? 15 : 8,
      max: 15,
    },
    { name: "Track or interest", points: track ? 15 : 0, max: 15 },
  ];
  const percent = parts.reduce((sum, { points }) => sum + points, 0);

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-surface shadow-lift lg:grid-cols-2">
      <div className="space-y-7 p-6 sm:p-10">
        <div>
          <p className="text-sm font-bold text-brand">{t("Example job")}</p>
          <h3 className="font-display text-2xl font-extrabold">
            {t("Junior web developer")}
          </h3>
        </div>
        <fieldset>
          <legend className="field-label">{t("Your skills")}</legend>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() =>
                  setSkills(
                    skills.includes(skill)
                      ? skills.filter((item) => item !== skill)
                      : [...skills, skill],
                  )
                }
                aria-pressed={skills.includes(skill)}
                className="chip"
              >
                {skill}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="field-label">{t("Your level")}</legend>
          <div className="flex flex-wrap gap-2">
            {EXPERIENCE_LEVELS.map((name, index) => (
              <button
                key={name}
                type="button"
                onClick={() => setLevel(index)}
                aria-pressed={level === index}
                className="chip"
              >
                {t(name)}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="flex cursor-pointer items-center gap-3 font-bold">
          <input
            type="checkbox"
            role="switch"
            checked={track}
            onChange={(e) => setTrack(e.target.checked)}
            className="relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-line transition-colors before:absolute before:top-1 before:left-1 before:size-5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-leaf checked:before:translate-x-5"
          />
          {t("My career track is Web Development")}
        </label>
      </div>

      <div className="flex flex-col items-center justify-center gap-8 bg-night p-6 text-white sm:p-10">
        <ProgressRing
          value={percent}
          max={100}
          label={t("{percent}% match", { percent })}
          className="size-48"
          track="stroke-white/15"
          fill="stroke-sun"
        >
          <span className="text-5xl">{t("{percent}%", { percent })}</span>
        </ProgressRing>
        <dl className="w-full space-y-4" aria-live="polite">
          {parts.map(({ name, points, max }) => (
            <div key={name}>
              <div className="flex justify-between gap-3">
                <dt className="font-bold">{t(name)}</dt>
                <dd>{t("{done} of {total}", { done: points, total: max })}</dd>
              </div>
              <div aria-hidden className="mt-1.5 h-2.5 rounded-r bg-white/15">
                <div
                  style={{ width: `${(points / max) * 100}%` }}
                  className="h-full rounded-r bg-leaf-bright transition-[width] duration-500"
                />
              </div>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default MatchCalculator;
