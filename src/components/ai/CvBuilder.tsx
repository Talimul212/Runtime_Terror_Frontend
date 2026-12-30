"use client";

import { useT } from "@/lib/i18n/client";
import { PrinterIcon, SparklesIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import resume from "@/assets/photos/resume.jpg";
import ProfileSection from "@/components/profile/ProfileSection";
import SaveBar from "@/components/profile/SaveBar";
import { TextField } from "@/components/ui/fields";
import { useAi } from "@/hooks/useAi";
import { useSaveProfile } from "@/hooks/useSaveProfile";
import { draftCv } from "@/lib/api";
import type { CvDraft } from "@/lib/types";
import { useAppSelector } from "@/store";
import AiStatus from "./AiStatus";
import CvPaper from "./CvPaper";

const CvBuilder = () => {
  const t = useT();
  const user = useAppSelector((state) => state.auth.user);
  const { state, save, markChanged } = useSaveProfile();
  const { error, loading, ask } = useAi<CvDraft>();
  const [form, setForm] = useState({
    phone: user?.phone ?? "",
    city: user?.city ?? "",
    website: user?.website ?? "",
    summary: user?.summary ?? "",
    projects: user?.projects ?? [],
  });
  const [written, setWritten] = useState(false);
  if (!user) return null;

  const change = (fields: Partial<typeof form>) => {
    setForm((before) => ({ ...before, ...fields }));
    markChanged();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void save({
      ...form,
      projects: form.projects.map((text) => text.trim()).filter(Boolean),
    });
  };

  const handleWrite = () =>
    ask(async () => {
      const draft = await draftCv();
      change(draft);
      setWritten(true);
      return draft;
    });

  const field = (name: "phone" | "city" | "website") => ({
    name,
    value: form[name],
    onChange: (e: { target: { value: string } }) =>
      change({ [name]: e.target.value }),
  });

  return (
    <ProfileSection
      title={t("Your CV")}
      text={t(
        "Made from your profile. Change the text on the left, see the page on the right.",
      )}
      photo={resume}
    >
      <div className="mb-6 flex justify-end print:hidden">
        <button onClick={() => window.print()} className="btn btn-primary">
          <PrinterIcon className="size-5" aria-hidden />
          {t("Print or save as PDF")}
        </button>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[24rem_minmax(0,1fr)] print:block">
        <div className="print:hidden">
          <section className="rounded-3xl bg-linear-to-br from-brand-deep to-brand p-6 text-white">
            <h2 className="text-2xl">{t("Better words in one click")}</h2>
            <p className="mt-2 mb-5 text-white/90">
              {t(
                "AI writes the summary and turns your projects into short points. It uses only what is in your saved profile.",
              )}
            </p>
            <button
              onClick={handleWrite}
              disabled={loading || !user.skills?.length}
              className="btn btn-sun w-full"
            >
              <SparklesIcon className="size-5" aria-hidden />
              {loading ? t("Writing...") : t("Write it for me")}
            </button>
            {!user.skills?.length && (
              <Link
                href="/profile/skills"
                className="mt-3 inline-block font-bold text-sun hover:underline"
              >
                {t("Add your skills first")}
              </Link>
            )}
          </section>
          <AiStatus
            loading={loading}
            text={t("Writing your CV text.")}
            error={error}
          />
          {written && !loading && !error && (
            <p role="status" className="mt-4 rounded-2xl bg-sun-soft p-4">
              <span className="font-bold">{t("Check every sentence.")}</span>{" "}
              {t(
                "It must be true. Then press Save, or leave the page to keep your old text.",
              )}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="panel mt-6 space-y-5 rounded-3xl p-6"
          >
            <TextField
              label={t("Phone")}
              type="tel"
              maxLength={30}
              {...field("phone")}
            />
            <TextField label={t("City")} maxLength={120} {...field("city")} />
            <TextField
              label={t("LinkedIn, GitHub or website")}
              maxLength={120}
              {...field("website")}
            />
            <div>
              <label htmlFor="summary" className="field-label">
                {t("Summary")}
              </label>
              <textarea
                id="summary"
                rows={5}
                maxLength={800}
                value={form.summary}
                onChange={(e) => change({ summary: e.target.value })}
                placeholder={t("Two or three sentences about you")}
                className="field"
              />
            </div>
            {form.projects.map((project, index) => (
              <div key={index}>
                <label htmlFor={`cv-project-${index}`} className="field-label">
                  {t("Project {value}", { value: index + 1 })}
                </label>
                <textarea
                  id={`cv-project-${index}`}
                  rows={5}
                  maxLength={1000}
                  value={project}
                  onChange={(e) =>
                    change({
                      projects: form.projects.map((text, item) =>
                        item === index ? e.target.value : text,
                      ),
                    })
                  }
                  className="field"
                />
              </div>
            ))}
            <p className="text-sm text-muted">
              {t(
                "The first line of a project is its title, each other line is a point.",
              )}{" "}
              <Link href="/profile/experience" className="link">
                {t("Add a project")}
              </Link>
            </p>
            <SaveBar state={state} />
          </form>
        </div>

        <div>
          <CvPaper cv={{ ...user, ...form }} />
          <p className="mt-3 text-sm text-muted print:hidden">
            {t("Name, education and skills come from")}{" "}
            <Link href="/profile/details" className="link">
              {t("your profile")}
            </Link>
            .
          </p>
        </div>
      </div>
    </ProfileSection>
  );
};

export default CvBuilder;
