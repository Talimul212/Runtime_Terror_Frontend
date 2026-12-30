"use client";

import { useT } from "@/lib/i18n/client";
import {
  ArrowRightIcon,
  ArrowUpTrayIcon,
  CheckCircleIcon,
  CheckIcon,
  PlusIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { useState, type DragEvent } from "react";
import resume from "@/assets/photos/resume.jpg";
import SaveBar from "@/components/profile/SaveBar";
import { useAi } from "@/hooks/useAi";
import { useSaveProfile } from "@/hooks/useSaveProfile";
import { analyzeCv } from "@/lib/api";
import { readPdf } from "@/lib/pdf";
import { sameSkillKey } from "@/lib/skills";
import type { CvReport } from "@/lib/types";
import { useAppSelector } from "@/store";
import AiHeader from "./AiHeader";
import AiStatus from "./AiStatus";
import OtherTools from "./OtherTools";

// Limits of the backend
const MIN_LENGTH = 100;
const MAX_LENGTH = 30_000;
const MAX_SKILLS = 50;

/** The skills found in the CV. A click adds one to the profile. */
const FoundSkills = ({ title, found }: { title: string; found: string[] }) => {
  const t = useT();
  const skills = useAppSelector((state) => state.auth.user?.skills) ?? [];
  const { state, save } = useSaveProfile();
  const owned = new Set(skills.map(sameSkillKey));
  const open = found.filter((skill) => !owned.has(sameSkillKey(skill)));
  const add = (names: string[]) =>
    save({ skills: [...skills, ...names].slice(0, MAX_SKILLS) });
  if (found.length === 0) return null;

  return (
    <section className="panel p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl">{title}</h2>
        {open.length > 1 && (
          <button
            onClick={() => add(open)}
            disabled={state.status === "saving"}
            className="link min-h-9 text-sm"
          >
            {t("Add all {open} to my skills", { open: open.length })}
          </button>
        )}
      </div>
      <ul className="flex flex-wrap gap-2">
        {found.map((skill) => {
          const has = owned.has(sameSkillKey(skill));
          return (
            <li key={skill}>
              <button
                onClick={() => add([skill])}
                disabled={has || state.status === "saving"}
                aria-label={
                  has
                    ? t("{skill}, in your skills", { skill })
                    : t("Add {skill} to my skills", { skill })
                }
                className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 font-medium transition-colors ${
                  has
                    ? "bg-leaf-soft text-leaf"
                    : "bg-brand-soft text-brand hover:bg-brand hover:text-white"
                }`}
              >
                {has ? (
                  <CheckIcon className="size-4" aria-hidden />
                ) : (
                  <PlusIcon className="size-4" aria-hidden />
                )}
                {skill}
              </button>
            </li>
          );
        })}
      </ul>
      {state.status === "failed" && (
        <p role="alert" className="mt-3 text-sm text-danger">
          {t("Not added. {message}", { message: state.message })}
        </p>
      )}
    </section>
  );
};

const Report = ({ report }: { report: CvReport }) => {
  const t = useT();
  return (
    <div className="mt-8 space-y-6">
      <p className="font-display text-2xl leading-snug font-bold text-balance">
        {report.summary}
      </p>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <FoundSkills title={t("Skills in your CV")} found={report.skills} />
        <FoundSkills title={t("Tools in your CV")} found={report.tools} />
      </div>

      <section>
        <h2 className="mb-4 text-2xl">{t("Jobs your CV points to")}</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {report.roles.map(({ title, reason }) => (
            <li
              key={title}
              className="rounded-2xl bg-night p-5 text-white sm:p-6"
            >
              <h3 className="font-display text-xl font-extrabold">{title}</h3>
              <p className="mt-1.5 text-white/80">{reason}</p>
              <Link
                href={`/profile/skill-gap?role=${encodeURIComponent(title)}`}
                className="mt-4 inline-flex min-h-9 items-center gap-1.5 font-bold text-sun hover:underline"
              >
                {t("See what is missing")}
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
        <section className="panel p-5 sm:p-6">
          <h2 className="mb-4 text-2xl">{t("Improve these first")}</h2>
          <ol className="space-y-5">
            {report.improvements.map(({ problem, fix }, index) => (
              <li key={problem} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sun font-display font-extrabold text-night">
                  {index + 1}
                </span>
                <div>
                  <p className="font-bold">{problem}</p>
                  <p className="mt-1 text-muted">{fix}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-2xl bg-leaf-soft p-5 sm:p-6">
          <h2 className="mb-4 text-2xl">{t("Already good")}</h2>
          <ul className="space-y-3">
            {report.strengths.map((text) => (
              <li key={text} className="flex gap-3">
                <CheckCircleIcon
                  className="size-6 shrink-0 text-leaf"
                  aria-hidden
                />
                {text}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="text-sm text-muted">
        {t(
          "Written by AI. We only show skills and tools that are really in your text.",
        )}
      </p>
    </div>
  );
};

const CvView = () => {
  const t = useT();
  const savedText = useAppSelector((state) => state.auth.user?.cvText);
  const { state, save, markChanged } = useSaveProfile();
  const { data, setData, error, loading, ask } = useAi<CvReport>();
  const [text, setText] = useState(savedText ?? "");
  const [fileMessage, setFileMessage] = useState("");

  const changeText = (value: string) => {
    setText(value);
    setData(null);
    markChanged();
  };

  const readFile = async (file?: File) => {
    if (!file) return;
    setFileMessage("Reading the file...");
    try {
      const found = await readPdf(file);
      if (found) changeText(found.slice(0, MAX_LENGTH));
      setFileMessage(
        found
          ? "Done. Check the text below."
          : "This PDF has no text, only pictures. Please paste the text instead.",
      );
    } catch {
      setFileMessage(
        "This file could not be read. Please paste the text instead.",
      );
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    void readFile(e.dataTransfer.files[0]);
  };

  return (
    <>
      <AiHeader
        photo={resume}
        title={t("Check your CV")}
        text={t(
          "The PDF stays on your computer. Only its text is saved, and it goes to Google Gemini when you press Check.",
        )}
        points={[
          t("Your skills, ready to add to your profile"),
          t("Jobs that your CV points to"),
          t("What to improve, and how to write it"),
        ]}
      >
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-brand bg-brand-soft p-4 transition-colors hover:bg-brand-soft/60 has-focus-visible:outline-3 has-focus-visible:outline-sun-strong"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
            <ArrowUpTrayIcon className="size-6" aria-hidden />
          </span>
          <span>
            <span className="block font-bold">{t("Choose a PDF file")}</span>
            <span className="text-sm text-muted">{t("or drop it here")}</span>
          </span>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => void readFile(e.target.files?.[0])}
            className="sr-only"
          />
        </label>
        <p role="status" className="mt-1.5 min-h-5 text-sm text-muted">
          {t(fileMessage)}
        </p>
        <label htmlFor="cv-text" className="field-label mt-2">
          {t("CV text or notes")}
        </label>
        <textarea
          id="cv-text"
          rows={8}
          maxLength={MAX_LENGTH}
          value={text}
          onChange={(e) => changeText(e.target.value)}
          placeholder={t("Paste your CV here")}
          className="field"
        />
        <div className="flex flex-wrap items-center gap-x-4">
          <button
            type="button"
            disabled={loading || text.trim().length < MIN_LENGTH}
            onClick={() => ask(() => analyzeCv(text))}
            className="btn btn-sun mt-6 text-lg"
          >
            {loading ? t("Checking...") : t("Check my CV")}
          </button>
          <SaveBar
            state={state}
            label={t("Save text")}
            onSave={() => save({ cvText: text })}
          />
        </div>
      </AiHeader>
      <AiStatus loading={loading} text={t("Reading your CV.")} error={error} />
      {data && !loading && <Report report={data} />}
      {!data && !loading && <OtherTools except="/profile/cv-analysis" />}
    </>
  );
};

export default CvView;
