"use client";

import Link from "next/link";
import { useState } from "react";
import ProgressRing from "@/components/ui/ProgressRing";
import { useT } from "@/lib/i18n/client";

const STEPS = [
  {
    text: "My CV shows the skills from this ad",
    href: "/blog/first-cv-without-experience",
    link: "How to write a CV",
  },
  {
    text: "I looked at the website of the company",
    href: "/blog/avoid-job-scams",
    link: "How to spot a fake offer",
  },
  {
    text: "I have one project or example to show",
    href: "/blog/close-a-skill-gap",
    link: "Ideas for a project",
  },
  {
    text: "I can say in one minute why I want this job",
    href: "/blog/first-job-interview",
    link: "Prepare for the interview",
  },
];

/** A small checklist before applying. It is not saved. */
const ApplySteps = () => {
  const t = useT();
  const [done, setDone] = useState<number[]>([]);

  return (
    <section className="rounded-2xl bg-sun-soft p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-4">
        <ProgressRing
          value={done.length}
          max={STEPS.length}
          label={t("{done} of {total} done", {
            done: done.length,
            total: STEPS.length,
          })}
          className="size-16"
          track="stroke-white"
          fill="stroke-sun-strong"
        >
          {t("{done}/{total}", { done: done.length, total: STEPS.length })}
        </ProgressRing>
        <h2 className="text-2xl">
          {done.length === STEPS.length
            ? t("You are ready. Apply now!")
            : t("Before you apply")}
        </h2>
      </div>
      <ul className="space-y-2">
        {STEPS.map(({ text, href, link }, index) => (
          <li
            key={text}
            className="flex flex-wrap items-center justify-between gap-x-4 rounded-xl bg-surface px-4 py-2"
          >
            <label className="flex min-h-10 cursor-pointer items-center gap-3 font-medium has-checked:text-muted has-checked:line-through">
              <input
                type="checkbox"
                checked={done.includes(index)}
                onChange={() =>
                  setDone(
                    done.includes(index)
                      ? done.filter((item) => item !== index)
                      : [...done, index],
                  )
                }
                className="size-5 accent-leaf"
              />
              {t(text)}
            </label>
            <Link href={href} className="link text-sm">
              {t(link)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ApplySteps;
