"use client";

import { useT } from "@/lib/i18n/client";
import { CheckCircleIcon, MapIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import mentor from "@/assets/photos/mentor.jpg";
import CourseLinks from "@/components/ui/CourseLinks";
import ProgressRing from "@/components/ui/ProgressRing";
import { useAi } from "@/hooks/useAi";
import { analyzeSkillGap } from "@/lib/api";
import type { SkillGap } from "@/lib/types";
import { useAppSelector } from "@/store";
import AiHeader from "./AiHeader";
import AiStatus from "./AiStatus";
import OtherTools from "./OtherTools";
import NeedSkills from "./NeedSkills";
import RoleField from "./RoleField";

const Result = ({ gap }: { gap: SkillGap }) => {
  const t = useT();
  const total = gap.have.length + gap.missing.length;
  return (
    <div className="mt-8 space-y-8">
      <section className="panel flex flex-wrap items-center gap-6 p-6 sm:p-8">
        <ProgressRing
          value={gap.have.length}
          max={total}
          label={t("You have {have} of {total} skills", {
            have: gap.have.length,
            total,
          })}
          className="size-32"
        >
          <span className="text-3xl">
            {gap.have.length}/{total}
          </span>
        </ProgressRing>
        <div className="min-w-0 flex-1 basis-72">
          <h2 className="text-3xl">
            {gap.missing.length === 0
              ? t("You have what a {targetJob} needs", {
                  targetJob: gap.targetJob,
                })
              : t("{missing} skills between you and {targetJob}", {
                  missing: gap.missing.length,
                  targetJob: gap.targetJob,
                })}
          </h2>
          <p className="mt-2 text-muted">{gap.summary}</p>
          <Link
            href={`/profile/roadmap?role=${encodeURIComponent(gap.targetJob)}`}
            className="btn btn-primary mt-5"
          >
            <MapIcon className="size-5" aria-hidden />
            {t("Plan a route for this job")}
          </Link>
        </div>
      </section>

      {gap.missing.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl">{t("Learn these, in this order")}</h2>
          <ol className="grid gap-5 md:grid-cols-2">
            {gap.missing.map((item, index) => (
              <li key={item.skill} className="panel flex gap-4 p-5 sm:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-night font-display text-lg font-extrabold text-white">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl">{item.skill}</h3>
                    <span
                      className={`rounded-lg px-2.5 py-0.5 text-sm font-bold ${
                        item.priority === "Must have"
                          ? "bg-coral-soft text-coral"
                          : "bg-canvas text-muted"
                      }`}
                    >
                      {t(item.priority)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-muted">{item.reason}</p>
                  <p className="mt-3 rounded-xl bg-sun-soft p-3.5">
                    <span className="font-bold">{t("This week:")}</span>{" "}
                    {item.firstStep}
                  </p>
                  {item.courses.length > 0 && (
                    <div className="mt-3">
                      <CourseLinks courses={item.courses} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {gap.have.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl">{t("What you already bring")}</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {gap.have.map(({ skill, use }) => (
              <li
                key={skill}
                className="flex gap-3 rounded-2xl bg-leaf-soft p-4"
              >
                <CheckCircleIcon
                  className="size-6 shrink-0 text-leaf"
                  aria-hidden
                />
                <p>
                  <span className="font-bold">{skill}.</span> {use}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="text-sm text-muted">
        {t(
          "Written by AI from the skills in your profile. It is a suggestion, not a promise.",
        )}
      </p>
    </div>
  );
};

const SkillGapView = ({ startRole = "" }: { startRole?: string }) => {
  const t = useT();
  const skills = useAppSelector((state) => state.auth.user?.skills) ?? [];
  const { data, error, loading, ask } = useAi<SkillGap>();
  const [role, setRole] = useState(startRole);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(() => analyzeSkillGap(role));
  };

  return (
    <>
      <AiHeader
        photo={mentor}
        title={t("What is still missing?")}
        text={t(
          "Choose a job. AI compares it with your skills and tells you what to learn first.",
        )}
        points={[
          t("The skills you already have"),
          t("The skills to learn, in order"),
          t("A first task and free courses"),
        ]}
      >
        {skills.length === 0 ? (
          <NeedSkills />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <RoleField value={role} onChange={setRole} />
            <button
              type="submit"
              disabled={loading}
              className="btn btn-sun w-full text-lg"
            >
              {loading ? t("Comparing...") : t("Compare with my skills")}
            </button>
          </form>
        )}
      </AiHeader>
      <AiStatus
        loading={loading}
        text={t("Comparing your skills with the job.")}
        error={error}
      />
      {data && !loading && <Result gap={data} />}
      {!data && !loading && <OtherTools except="/profile/skill-gap" />}
    </>
  );
};

export default SkillGapView;
