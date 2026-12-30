"use client";

import { useT } from "@/lib/i18n/client";
import {
  CheckIcon,
  FlagIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/solid";
import CourseLinks from "@/components/ui/CourseLinks";
import SkillChips from "@/components/ui/SkillChips";
import { stopWeeks } from "@/lib/format";
import type { RoadmapStop } from "@/lib/types";

interface Props {
  stop: RoadmapStop;
  number: number;
  total: number;
  done: boolean;
  /** Left out in the printed version */
  onToggleDone?: () => void;
}

/** Everything to do at one stop. */
const StopDetails = ({ stop, number, total, done, onToggleDone }: Props) => {
  const t = useT();
  return (
    <article className="panel overflow-hidden rounded-3xl print:mb-6 print:break-inside-avoid">
      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="p-6 sm:p-8">
          <p className="font-bold text-brand">
            {t("Stop {number} of {total}", { number, total })} ·{" "}
            {stopWeeks(stop, t)}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl">{stop.title}</h2>
          <p className="mt-2 mb-4 text-lg text-muted">{stop.goal}</p>
          <SkillChips skills={stop.skills} matched={done ? stop.skills : []} />
          <h3 className="mt-7 mb-3 text-xl">{t("What to do")}</h3>
          <ol className="space-y-3">
            {stop.steps.map((step, index) => (
              <li key={index} className="flex gap-3.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand font-display font-extrabold text-white">
                  {index + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-6 bg-canvas p-6 sm:p-8">
          <section className="rounded-2xl bg-sun p-5 text-night">
            <h3 className="flex items-center gap-2 text-lg">
              <WrenchScrewdriverIcon className="size-5 shrink-0" aria-hidden />
              {t("Build: {title}", { title: stop.project.title })}
            </h3>
            <p className="mt-1.5">{stop.project.description}</p>
          </section>
          {stop.courses.length > 0 && (
            <section>
              <h3 className="mb-2 text-lg">{t("Courses that help")}</h3>
              <CourseLinks courses={stop.courses} />
            </section>
          )}
          <section>
            <h3 className="mb-1 flex items-center gap-2 text-lg">
              <FlagIcon className="size-5 shrink-0 text-coral" aria-hidden />
              {t("You are ready to go on when")}
            </h3>
            <p className="text-muted">{stop.milestone}</p>
          </section>
          {onToggleDone && (
            <button
              onClick={onToggleDone}
              aria-pressed={done}
              className={`btn mt-auto min-h-13 w-full text-lg ${
                done ? "bg-leaf-soft text-leaf" : "btn-primary"
              }`}
            >
              <CheckIcon className="size-5" aria-hidden />
              {done ? t("Finished") : t("Mark as finished")}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default StopDetails;
