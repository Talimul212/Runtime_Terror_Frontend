"use client";

import { useT } from "@/lib/i18n/client";
import { useState, type FormEvent } from "react";
import student from "@/assets/photos/student.jpg";
import ProgressRing from "@/components/ui/ProgressRing";
import { useAi } from "@/hooks/useAi";
import { useRoadmap } from "@/hooks/useRoadmap";
import { createRoadmap, errorMessage, saveRoadmapProgress } from "@/lib/api";
import type { Roadmap } from "@/lib/types";
import { useAppSelector } from "@/store";
import AiHeader from "./AiHeader";
import AiStatus from "./AiStatus";
import OtherTools from "./OtherTools";
import NeedSkills from "./NeedSkills";
import RoleField from "./RoleField";
import RoutePlan from "./RoutePlan";

interface ChoiceProps {
  name: string;
  label: string;
  options: { value: number; text: string }[];
  value: number;
  onChange: (value: number) => void;
}

const Choice = ({ name, label, options, value, onChange }: ChoiceProps) => {
  const t = useT();
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="flex rounded-xl bg-canvas p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className="grid min-h-10 flex-1 cursor-pointer place-items-center rounded-lg px-1 text-center text-sm font-bold transition-colors hover:text-brand has-checked:bg-brand has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-sun-strong"
          >
            <input
              type="radio"
              name={name}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {t(option.text, { count: option.value })}
          </label>
        ))}
      </div>
    </fieldset>
  );
};

const MONTHS = [1, 3, 6, 12].map((value) => ({
  value,
  text: "{count}",
}));
const HOURS = [5, 10, 20, 30].map((value) => ({
  value,
  text: "{count}",
}));

interface Props {
  startRole?: string;
  startStop?: number;
}

const RoadmapView = ({ startRole = "", startStop }: Props) => {
  const t = useT();
  const skills = useAppSelector((state) => state.auth.user?.skills) ?? [];
  const { roadmap, setRoadmap, error: loadError } = useRoadmap();
  const { error, loading, ask } = useAi<Roadmap>();
  const [role, setRole] = useState(startRole);
  const [months, setMonths] = useState(3);
  const [hoursPerWeek, setHours] = useState(10);
  const [saveError, setSaveError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      roadmap?.done.length &&
      !window.confirm(
        t("A new roadmap replaces the old one and its progress. Go on?"),
      )
    )
      return;
    ask(async () => {
      const created = await createRoadmap({
        targetRole: role,
        months,
        hoursPerWeek,
      });
      setRoadmap(created);
      window.scrollTo({ top: 0 });
      return created;
    });
  };

  const handleProgress = async (done: number[]) => {
    if (!roadmap) return;
    const before = roadmap;
    setSaveError("");
    setRoadmap({ ...roadmap, done });
    try {
      await saveRoadmapProgress(done);
    } catch (reason) {
      setRoadmap(before);
      setSaveError(
        t("Not saved. {message}", { message: t(errorMessage(reason)) }),
      );
    }
  };

  const planner = (
    <>
      <AiHeader
        photo={student}
        title={t("Your route to the job")}
        text={t(
          "Choose where you want to go. AI plans the road from the skills you have today.",
        )}
        points={[
          t("Stops with clear steps and weeks"),
          t("A project to build at each stop"),
          t("The right moment to start applying"),
        ]}
      >
        {skills.length === 0 ? (
          <NeedSkills />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <RoleField value={role} onChange={setRole} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Choice
                name="months"
                label={t("Months")}
                options={MONTHS}
                value={months}
                onChange={setMonths}
              />
              <Choice
                name="hours"
                label={t("Study hours each week")}
                options={HOURS}
                value={hoursPerWeek}
                onChange={setHours}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-sun w-full text-lg"
            >
              {loading
                ? t("Planning...")
                : roadmap
                  ? t("Plan a new route")
                  : t("Plan my route")}
            </button>
          </form>
        )}
      </AiHeader>
      <AiStatus
        loading={loading}
        text={t("Planning your stops.")}
        error={error || loadError || saveError}
      />
      {!loading && <OtherTools except="/profile/roadmap" />}
    </>
  );
  if (!roadmap || loading) return planner;

  // Who has a roadmap wants to see it first. The form for a new one comes after it.
  return (
    <>
      <section aria-label={t("Your roadmap")} className="mb-10">
        <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ProgressRing
            value={roadmap.done.length}
            max={roadmap.stops.length}
            label={t("{done} of {stops} stops finished", {
              done: roadmap.done.length,
              stops: roadmap.stops.length,
            })}
            className="size-20"
          >
            <span className="text-xl">
              {roadmap.done.length}/{roadmap.stops.length}
            </span>
          </ProgressRing>
          <div className="min-w-0 flex-1 basis-64">
            <h2 className="text-3xl">
              {t("Route to {targetRole}", { targetRole: roadmap.targetRole })}
            </h2>
            <p className="mt-1 text-muted">
              {t("{value} weeks, {hoursPerWeek} hours a week. {summary}", {
                value: roadmap.months * 4,
                hoursPerWeek: roadmap.hoursPerWeek,
                summary: roadmap.summary,
              })}
            </p>
          </div>
        </div>
        <RoutePlan
          // A new plan starts again at its first stop.
          key={roadmap.summary}
          roadmap={roadmap}
          startStop={startStop}
          onProgress={handleProgress}
        />
      </section>
      {planner}
    </>
  );
};

export default RoadmapView;
