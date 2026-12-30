"use client";

import { BookOpenIcon, BriefcaseIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useState } from "react";
import team from "@/assets/photos/team.jpg";
import Notice from "@/components/ui/Notice";
import PhotoBanner from "@/components/ui/PhotoBanner";
import ProgressRing from "@/components/ui/ProgressRing";
import { useDashboard } from "@/hooks/useDashboard";
import { useT } from "@/lib/i18n/client";
import { JobMatches, ResourceMatches } from "./MatchList";

const RecommendationsView = () => {
  const t = useT();
  const { data, error } = useDashboard();
  const [show, setShow] = useState<"jobs" | "resources">("jobs");
  const best = data?.recommendedJobs[0]?.percent;

  return (
    <>
      <PhotoBanner
        title={t("Your matches")}
        text={t("Best match first. The green line says why each one is here.")}
        photo={team}
      >
        {best !== undefined && (
          <div className="flex items-center gap-4">
            <ProgressRing
              value={best}
              max={100}
              label={t("{percent}% match", { percent: best })}
              className="size-28"
              track="stroke-white/25"
              fill="stroke-sun"
            >
              <span className="text-2xl">
                {t("{percent}%", { percent: best })}
              </span>
            </ProgressRing>
            <p className="max-w-24 leading-tight font-bold">
              {t("Your best match")}
            </p>
          </div>
        )}
      </PhotoBanner>

      {error ? (
        <div className="mt-7">
          <Notice title={t("Your matches could not be loaded")}>
            {t(error)}
          </Notice>
        </div>
      ) : !data ? (
        <div
          role="status"
          aria-label={t("Loading your matches...")}
          className="mt-7 grid gap-5 md:grid-cols-2"
        >
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-3xl bg-line/60"
            />
          ))}
        </div>
      ) : (
        <>
          <div className="my-7 grid grid-cols-2 gap-3 sm:max-w-md">
            {(
              [
                ["jobs", "Jobs", BriefcaseIcon],
                ["resources", "Courses", BookOpenIcon],
              ] as const
            ).map(([value, name, Icon]) => (
              <button
                key={value}
                onClick={() => setShow(value)}
                aria-pressed={show === value}
                className="flex min-h-14 items-center justify-center gap-2.5 rounded-2xl border-2 border-line bg-surface text-lg font-bold transition hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
              >
                <Icon className="size-5" aria-hidden />
                {t(name)}
                <span className="opacity-80">
                  {t("{count}", { count: data.totals[value] })}
                </span>
              </button>
            ))}
          </div>
          {show === "jobs" ? (
            <>
              <JobMatches data={data} />
              {data.totals.jobs > data.recommendedJobs.length && (
                <p className="mt-4 text-muted">
                  {t("These are the best {recommendedJobs}.", {
                    recommendedJobs: data.recommendedJobs.length,
                  })}{" "}
                  <Link href="/jobs" className="link">
                    {t("Search all jobs")}
                  </Link>
                </p>
              )}
            </>
          ) : (
            <ResourceMatches data={data} />
          )}
        </>
      )}
    </>
  );
};

export default RecommendationsView;
