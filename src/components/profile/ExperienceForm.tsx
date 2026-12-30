"use client";

import { useT } from "@/lib/i18n/client";
import { PlusIcon, TrashIcon } from "@heroicons/react/20/solid";
import { useState, type FormEvent } from "react";
import workshop from "@/assets/photos/workshop.jpg";
import { TextField } from "@/components/ui/fields";
import { useSaveProfile } from "@/hooks/useSaveProfile";
import { useAppSelector } from "@/store";
import ProfileSection from "./ProfileSection";
import SaveBar from "./SaveBar";
import TipCard from "./TipCard";

const MAX_LENGTH = 1000;

const ExperienceForm = () => {
  const t = useT();
  const { user } = useAppSelector((state) => state.auth);
  const { state, save, markChanged } = useSaveProfile();
  const [projects, setProjects] = useState(
    user?.projects?.length ? user.projects : [""],
  );

  const changeProjects = (next: string[]) => {
    setProjects(next);
    markChanged();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    save({
      jobTitle: String(form.get("jobTitle") ?? ""),
      companyName: String(form.get("companyName") ?? ""),
      projects: projects.map((text) => text.trim()).filter(Boolean),
    });
  };

  return (
    <ProfileSection
      title={t("Experience and projects")}
      text={t("No job yet? Class projects and volunteer work count too.")}
      photo={workshop}
      aside={
        <TipCard
          title={t("How to write it")}
          tips={[
            t(
              "The first line is the title, such as “Budget app for our club”.",
            ),
            t("Then one line for each thing you did, starting with a verb."),
            t("Name the tools, and give a number if you have one."),
          ]}
        >
          <p className="mt-6 rounded-2xl bg-white/10 p-4 leading-relaxed whitespace-pre-line">
            <span className="block text-sm font-bold text-sun">
              {t("Example")}
            </span>
            {t(
              "Website for the college library\nBuilt 5 pages with HTML and CSS\nTested it with 12 students",
            )}
          </p>
        </TipCard>
      }
    >
      <form
        onSubmit={handleSubmit}
        onChange={markChanged}
        className="space-y-5"
      >
        <div className="panel grid gap-5 rounded-3xl p-6 sm:grid-cols-2 sm:p-7">
          <TextField
            label={t("Latest job title (optional)")}
            name="jobTitle"
            defaultValue={user?.jobTitle}
            maxLength={120}
          />
          <TextField
            label={t("Company (optional)")}
            name="companyName"
            defaultValue={user?.companyName}
            maxLength={120}
          />
        </div>
        <div className="space-y-5">
          {projects.map((project, index) => (
            <div key={index} className="panel rounded-3xl p-6 sm:p-7">
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor={`project-${index}`}
                  className="flex items-center gap-3 text-lg font-bold"
                >
                  <span
                    aria-hidden
                    className="grid size-10 place-items-center rounded-xl bg-sun font-display font-extrabold"
                  >
                    {t("{count}", { count: index + 1 })}
                  </span>
                  {t("Project or experience {value}", { value: index + 1 })}
                </label>
                {projects.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      changeProjects(projects.filter((_, i) => i !== index))
                    }
                    className="flex min-h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-danger transition-colors hover:bg-coral-soft"
                  >
                    <TrashIcon className="size-4" aria-hidden />
                    {t("Remove")}
                  </button>
                )}
              </div>
              <textarea
                id={`project-${index}`}
                rows={5}
                maxLength={MAX_LENGTH}
                value={project}
                onChange={(e) =>
                  setProjects(
                    projects.map((text, i) =>
                      i === index ? e.target.value : text,
                    ),
                  )
                }
                placeholder={t(
                  "What you made, which tools you used, and what came out of it",
                )}
                className="field"
              />
              <p className="mt-1.5 text-right text-sm text-muted">
                {t("{done} of {total}", {
                  done: project.length,
                  total: MAX_LENGTH,
                })}
              </p>
            </div>
          ))}
        </div>
        {projects.length < 20 && (
          <button
            type="button"
            onClick={() => changeProjects([...projects, ""])}
            className="flex min-h-16 w-full items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-brand/50 font-bold text-brand transition-colors hover:border-brand hover:bg-brand-soft"
          >
            <PlusIcon className="size-6" aria-hidden />
            {t("Add another")}
          </button>
        )}
        <SaveBar state={state} />
      </form>
    </ProfileSection>
  );
};

export default ExperienceForm;
