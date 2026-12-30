"use client";

import type { FormEvent } from "react";
import graduates from "@/assets/photos/graduates.jpg";
import { TextField } from "@/components/ui/fields";
import { useSaveProfile } from "@/hooks/useSaveProfile";
import { useT } from "@/lib/i18n/client";
import { fieldLook } from "@/lib/look";
import { CAREER_TRACKS, EXPERIENCE_LEVELS } from "@/lib/options";
import type { ExperienceLevel } from "@/lib/types";
import { useAppSelector } from "@/store";
import ProfileSection from "./ProfileSection";
import SaveBar from "./SaveBar";
import TipCard from "./TipCard";

/** The career field that gives each track its icon and colour */
const TRACK_LOOK: Record<string, string> = {
  "Web Development": "Frontend",
  "Mobile Development": "Mobile",
  "Data & AI": "Data",
  Design: "Design",
  "Marketing & Writing": "Marketing",
  "IT Support & Testing": "Support",
  "Sales & Operations": "Sales",
  "Research & Management": "Research",
};

const LEVEL_TEXT: Record<ExperienceLevel, string> = {
  Fresher: "Still studying, or no job yet",
  Junior: "About one or two years of work",
  Mid: "Three years or more",
};

const card =
  "group relative cursor-pointer rounded-2xl border-2 border-line p-4 transition hover:border-brand has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:outline-3 has-focus-visible:outline-sun-strong";

const ProfileForm = () => {
  const t = useT();
  const { user } = useAppSelector((state) => state.auth);
  const { state, save, markChanged } = useSaveProfile();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "");
    void save({
      fullName: value("fullName"),
      education: value("education"),
      experienceLevel: value("experienceLevel") as ExperienceLevel,
      careerTrack: value("careerTrack"),
    });
  };

  return (
    <ProfileSection
      title={user?.fullName ?? t("Your profile")}
      text={t("Your track and level help us choose jobs.")}
      photo={graduates}
      aside={
        <TipCard
          title={t("Why we ask")}
          tips={[
            t("The right level gives a job 15 of its 100 points."),
            t("Jobs in the field of your track get up to 15 points more."),
            t("Your name and education also go into your CV."),
          ]}
        />
      }
    >
      <form
        onSubmit={handleSubmit}
        onChange={markChanged}
        className="panel space-y-7 rounded-3xl p-6 sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label={t("Full name")}
            name="fullName"
            defaultValue={user?.fullName}
            minLength={2}
            maxLength={80}
            required
          />
          <TextField
            label={t("Education or department")}
            name="education"
            defaultValue={user?.education}
            maxLength={120}
            required
          />
        </div>

        <fieldset>
          <legend className="mb-3 text-xl font-bold">
            {t("Career track")}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_TRACKS.map((track) => {
              const { icon: Icon, tone } = fieldLook(TRACK_LOOK[track]);
              return (
                <label key={track} className={card}>
                  <input
                    type="radio"
                    name="careerTrack"
                    value={track}
                    defaultChecked={user?.careerTrack === track}
                    required
                    className="absolute top-4 right-4 size-5 accent-brand"
                  />
                  <span
                    className={`mb-3 grid size-12 place-items-center rounded-2xl transition-transform group-hover:scale-105 ${tone}`}
                  >
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="leading-tight font-bold">{t(track)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-xl font-bold">
            {t("Experience level")}
          </legend>
          <div className="grid gap-3 sm:grid-cols-3">
            {EXPERIENCE_LEVELS.map((level, index) => (
              <label key={level} className={card}>
                <input
                  type="radio"
                  name="experienceLevel"
                  value={level}
                  defaultChecked={user?.experienceLevel === level}
                  required
                  className="absolute top-4 right-4 size-5 accent-brand"
                />
                <span aria-hidden className="mb-3 flex h-8 items-end gap-1.5">
                  {["h-3", "h-5.5", "h-8"].map((height, bar) => (
                    <span
                      key={height}
                      className={`w-3 rounded ${height} ${bar <= index ? "bg-leaf-bright" : "bg-line"}`}
                    />
                  ))}
                </span>
                <span className="block font-bold">{t(level)}</span>
                <span className="text-sm text-muted">
                  {t(LEVEL_TEXT[level])}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <TextField
          label={t("Email")}
          name="email"
          defaultValue={user?.email}
          hint={t("The email cannot be changed here.")}
          disabled
        />
        <SaveBar state={state} />
      </form>
    </ProfileSection>
  );
};

export default ProfileForm;
