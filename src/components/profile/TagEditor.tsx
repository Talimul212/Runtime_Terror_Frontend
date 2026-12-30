"use client";

import { XMarkIcon } from "@heroicons/react/16/solid";
import { PlusIcon } from "@heroicons/react/20/solid";
import type { StaticImageData } from "next/image";
import { useState, type FormEvent } from "react";
import { useSaveProfile } from "@/hooks/useSaveProfile";
import { useT } from "@/lib/i18n/client";
import { fieldLook } from "@/lib/look";
import { sameSkillKey } from "@/lib/skills";
import { useAppSelector } from "@/store";
import LiveMatches from "./LiveMatches";
import ProfileSection from "./ProfileSection";
import SaveBar from "./SaveBar";
import TipCard from "./TipCard";

interface Props {
  field: "skills" | "careerInterests";
  title: string;
  text: string;
  photo: StaticImageData;
  focus?: string;
  label: string;
  placeholder: string;
  /** Ideas to tap, in groups. `look` is a career field: it gives icon and colour. */
  groups: { name: string; look: string; items: string[] }[];
}

/** Add and remove short texts, then save them to one field of the profile. */
const TagEditor = ({
  field,
  label,
  placeholder,
  groups,
  ...section
}: Props) => {
  const t = useT();
  const saved = useAppSelector((state) => state.auth.user?.[field]);
  const { state, save, markChanged } = useSaveProfile();
  const [tags, setTags] = useState(saved ?? []);
  const [text, setText] = useState("");

  const has = (tag: string) =>
    tags.some((item) => sameSkillKey(item) === sameSkillKey(tag));

  const change = (next: string[]) => {
    setTags(next);
    markChanged();
  };
  const remove = (tag: string) =>
    change(tags.filter((item) => sameSkillKey(item) !== sameSkillKey(tag)));
  const add = (tag: string) => !has(tag) && change([...tags, tag]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    // "HTML, CSS" adds two tags
    const added = text
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item && !has(item));
    if (added.length > 0) change([...new Set([...tags, ...added])]);
    setText("");
  };

  return (
    <ProfileSection
      {...section}
      aside={
        field === "skills" ? (
          <LiveMatches skills={tags} onAdd={add} />
        ) : (
          <TipCard
            title={t("What interests do")}
            tips={[
              t("A job about one of your interests gets up to 15 points more."),
              t("Courses about them move up in your list."),
              t("Three or four are enough. Too many say nothing about you."),
            ]}
          />
        )
      }
    >
      <div className="space-y-6">
        <section className="panel rounded-3xl p-6 sm:p-7">
          <form onSubmit={handleAdd}>
            <label htmlFor={field} className="field-label">
              {label}
            </label>
            <div className="flex gap-2">
              <input
                id={field}
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={200}
                placeholder={placeholder}
                className="field"
              />
              <button type="submit" className="btn btn-sun shrink-0">
                <PlusIcon className="size-5" aria-hidden />
                {t("Add")}
              </button>
            </div>
          </form>

          {tags.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex animate-pop items-center gap-1 rounded-xl bg-leaf pl-4 font-bold text-white"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => remove(tag)}
                    aria-label={t("Remove {tag}", { tag })}
                    className="grid size-11 place-items-center rounded-xl transition-colors hover:bg-night"
                  >
                    <XMarkIcon className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 rounded-2xl bg-canvas p-5 text-muted">
              {t("Nothing added yet. Tap one below, or write your own.")}
            </p>
          )}
          <SaveBar state={state} onSave={() => save({ [field]: tags })} />
        </section>

        <div className="grid gap-5 sm:grid-cols-2">
          {groups.map(({ name, look, items }) => {
            const { icon: Icon, tone } = fieldLook(look);
            return (
              <section key={name} className="panel rounded-3xl p-5">
                <h2 className="flex items-center gap-3 text-lg">
                  <span
                    className={`grid size-11 place-items-center rounded-2xl ${tone}`}
                  >
                    <Icon className="size-6" aria-hidden />
                  </span>
                  {t(name)}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => {
                    const chosen = has(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={chosen}
                        onClick={() => (chosen ? remove(item) : add(item))}
                        className="min-h-10 rounded-xl border-2 border-line px-3 text-sm font-bold transition hover:border-brand hover:text-brand aria-pressed:border-leaf aria-pressed:bg-leaf-soft aria-pressed:text-leaf"
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </ProfileSection>
  );
};

export default TagEditor;
