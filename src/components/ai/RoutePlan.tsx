"use client";

import { useT } from "@/lib/i18n/client";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  PrinterIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import { useRef, useState } from "react";
import SkillChips from "@/components/ui/SkillChips";
import type { Roadmap } from "@/lib/types";
import RouteMap, { currentPlace, type RoutePlace } from "./RouteMap";
import StopDetails from "./StopDetails";

const ApplyDetails = ({ roadmap }: { roadmap: Roadmap }) => {
  const t = useT();
  return (
    <article className="rounded-3xl bg-sun p-6 text-night sm:p-8">
      <h2 className="text-3xl sm:text-4xl">{t("Start applying here")}</h2>
      <p className="mt-3 max-w-2xl text-lg">{roadmap.applyAdvice}</p>
      <h3 className="mt-6 mb-3 text-xl">{t("Search for these jobs")}</h3>
      <ul className="flex flex-wrap gap-2">
        {roadmap.jobTitles.map((title) => (
          <li key={title}>
            <a
              href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(title)}&location=Bangladesh`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-night text-white hover:bg-brand"
            >
              {t("{title} on LinkedIn", { title })}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
};

const FinishDetails = ({ roadmap }: { roadmap: Roadmap }) => {
  const t = useT();
  const arrived = currentPlace(roadmap) === "finish";
  return (
    <article className="panel rounded-3xl p-6 sm:p-8">
      <h2 className="text-3xl sm:text-4xl">
        {arrived
          ? t("You finished every stop")
          : t("Your goal: {targetRole}", { targetRole: roadmap.targetRole })}
      </h2>
      <p className="mt-3 mb-5 max-w-2xl text-lg text-muted">
        {arrived
          ? t("Add your new skills to your profile, so that more jobs match.")
          : t(
              "At the end of this route you can show these skills. The plan is a suggestion, not a promise of a job.",
            )}
      </p>
      <SkillChips
        skills={[...new Set(roadmap.stops.flatMap((stop) => stop.skills))]}
        matched={[
          ...new Set(
            roadmap.done.flatMap((index) => roadmap.stops[index]?.skills ?? []),
          ),
        ]}
      />
      <Link
        href={arrived ? "/profile/skills" : "/profile/recommendations"}
        className="btn btn-primary mt-6"
      >
        {arrived ? t("Update my skills") : t("See jobs that match today")}
      </Link>
    </article>
  );
};

interface Props {
  roadmap: Roadmap;
  /** Stop to open first. Without it: where the user is now. */
  startStop?: number;
  onProgress: (done: number[]) => void;
}

/** The map, and below it the place that is chosen on the map. */
const RoutePlan = ({ roadmap, startStop, onProgress }: Props) => {
  const t = useT();
  const { stops, done, applyAfter } = roadmap;
  const [place, setPlace] = useState<RoutePlace>(
    startStop !== undefined && startStop < stops.length
      ? startStop
      : currentPlace(roadmap),
  );
  const details = useRef<HTMLDivElement>(null);

  // All places in the order of the road, for "Back" and "Next"
  const order: RoutePlace[] = [
    ...stops.flatMap((_, index) =>
      index === applyAfter ? [index, "apply" as const] : [index],
    ),
    "finish",
  ];
  const position = order.indexOf(place);
  const previous = order[position - 1];
  const next = order[position + 1];
  const stop = typeof place === "number" ? stops[place] : undefined;

  const go = (target: RoutePlace) => {
    setPlace(target);
    // Only scrolls when the details are not on the screen, such as on a phone.
    requestAnimationFrame(() =>
      details.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    );
  };

  const toggleDone = (index: number) => {
    if (done.includes(index)) {
      onProgress(done.filter((item) => item !== index));
      return;
    }
    onProgress([...done, index]);
    if (next !== undefined) go(next);
  };

  return (
    <>
      <div className="print:hidden">
        <RouteMap roadmap={roadmap} selected={place} onSelect={go} />
        <div
          ref={details}
          aria-live="polite"
          className="mt-5 scroll-mt-14 scroll-mb-6"
        >
          {stop && typeof place === "number" ? (
            <StopDetails
              stop={stop}
              number={place + 1}
              total={stops.length}
              done={done.includes(place)}
              onToggleDone={() => toggleDone(place)}
            />
          ) : place === "apply" ? (
            <ApplyDetails roadmap={roadmap} />
          ) : (
            <FinishDetails roadmap={roadmap} />
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {previous !== undefined && (
            <button onClick={() => go(previous)} className="btn btn-quiet">
              <ArrowLeftIcon className="size-5" aria-hidden />
              {t("Back")}
            </button>
          )}
          {next !== undefined && (
            <button onClick={() => go(next)} className="btn btn-quiet">
              {t("Next")}
              <ArrowRightIcon className="size-5" aria-hidden />
            </button>
          )}
          <button
            onClick={() => window.print()}
            className="btn btn-quiet sm:ml-auto"
          >
            <PrinterIcon className="size-5" aria-hidden />
            {t("Print or save as PDF")}
          </button>
        </div>
      </div>

      {/* On paper all stops stand below each other */}
      <div className="hidden print:block">
        {stops.map((item, index) => (
          <StopDetails
            key={index}
            stop={item}
            number={index + 1}
            total={stops.length}
            done={done.includes(index)}
          />
        ))}
        <ApplyDetails roadmap={roadmap} />
      </div>
    </>
  );
};

export default RoutePlan;
