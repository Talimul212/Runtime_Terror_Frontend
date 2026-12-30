"use client";

import { useT } from "@/lib/i18n/client";
import {
  ArrowRightIcon,
  CheckIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";
import Form from "next/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RouteMap from "@/components/ai/RouteMap";
import JobLogo from "@/components/listing/JobLogo";
import { ResourceMatches } from "@/components/profile/MatchList";
import Avatar from "@/components/ui/Avatar";
import MatchRing from "@/components/ui/MatchRing";
import Notice from "@/components/ui/Notice";
import ProgressRing from "@/components/ui/ProgressRing";
import SkillChips from "@/components/ui/SkillChips";
import { useDashboard } from "@/hooks/useDashboard";
import { useRoadmap } from "@/hooks/useRoadmap";
import { translateReason } from "@/lib/i18n/translate";
import { profileSteps } from "@/lib/profile";
import type { Dashboard, JobMatch, User } from "@/lib/types";
import { useAppSelector } from "@/store";

const Skeleton = ({ className }: { className: string }) => (
  <div
    aria-hidden
    className={`animate-pulse rounded-3xl bg-line/60 ${className}`}
  />
);

const ProfileCard = ({ user }: { user: User }) => {
  const t = useT();
  const steps = profileSteps(user);
  const done = steps.filter((step) => step.done).length;
  const next = steps.find((step) => !step.done);
  const skills = user.skills ?? [];

  return (
    <section className="panel flex flex-col rounded-3xl p-6">
      <div className="flex items-center gap-4">
        <ProgressRing
          value={done}
          max={steps.length}
          label={t("{done} of {steps} parts of your profile are complete", {
            done,
            steps: steps.length,
          })}
          className="size-20"
          fill="stroke-sun"
        >
          <Avatar
            name={user.fullName}
            className="size-12 rounded-full text-lg"
          />
        </ProgressRing>
        <div className="min-w-0">
          <h2 className="truncate text-xl">{user.fullName}</h2>
          <p className="text-sm text-muted">
            {[user.careerTrack, user.experienceLevel]
              .flatMap((item) => (item ? [t(item)] : []))
              .join(", ")}
          </p>
          <Link href="/profile/details" className="link text-sm">
            {t("Edit profile")}
          </Link>
        </div>
      </div>
      <div className="mt-5 mb-5">
        {skills.length > 0 ? (
          <>
            <SkillChips skills={skills.slice(0, 8)} />
            <Link
              href="/profile/skills"
              className="link mt-2.5 inline-block text-sm"
            >
              {skills.length > 8
                ? t("All {skills} skills", { skills: skills.length })
                : t("Edit skills")}
            </Link>
          </>
        ) : (
          <p className="text-muted">
            {t("Your skills decide which jobs you see.")}
          </p>
        )}
      </div>
      {next ? (
        <Link href={next.href} className="btn btn-sun mt-auto w-full">
          {t(next.name)}
        </Link>
      ) : (
        <p className="mt-auto flex items-center gap-2 font-bold text-leaf">
          <CheckIcon className="size-5" aria-hidden />
          {t("Your profile is complete")}
        </p>
      )}
    </section>
  );
};

/** The best job the user can really apply to, large. */
const TopMatch = ({ match }: { match: JobMatch }) => {
  const t = useT();
  const { job, percent, matchedSkills, missingSkills } = match;

  return (
    <section className="relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-brand-deep via-brand-strong to-brand p-6 text-white sm:p-8">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="font-bold text-sun">
            {job.url
              ? t("Your best match to apply to now")
              : t("Your best match today")}
          </p>
          <h2 className="mt-2 text-3xl leading-tight sm:text-4xl">
            {job.title}
          </h2>
          <div className="mt-3 flex items-center gap-3">
            <JobLogo job={job} className="size-10 rounded-xl" />
            <p className="text-white/90">
              {job.company}, {t(job.location)}. {t(job.jobType)}
            </p>
          </div>
        </div>
        <ProgressRing
          value={percent}
          max={100}
          label={t("{percent}% match", { percent })}
          className="size-24 sm:size-32"
          track="stroke-white/20"
          fill="stroke-sun"
        >
          <span className="text-2xl sm:text-3xl">
            {t("{percent}%", { percent })}
          </span>
        </ProgressRing>
      </div>
      <dl className="mt-6 mb-7 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-sm text-white/75">{t("You have")}</dt>
          <dd className="font-bold">
            {matchedSkills.join(", ") || t("Nothing yet")}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-white/75">{t("Still to learn")}</dt>
          <dd className="font-bold">
            {missingSkills.join(", ") || t("Nothing. Apply now!")}
          </dd>
        </div>
      </dl>
      <div className="mt-auto flex flex-wrap gap-3">
        <Link href={`/job/${job._id}`} className="btn btn-sun px-7">
          {t("View job")}
        </Link>
        <Link
          href="/profile/recommendations"
          className="btn border-2 border-white/40 hover:bg-white hover:text-brand"
        >
          {t("All my matches")}
        </Link>
      </div>
    </section>
  );
};

/** The map of the saved roadmap, or an invitation to make one. */
const RouteCard = () => {
  const t = useT();
  const router = useRouter();
  const { roadmap, error } = useRoadmap();
  if (error)
    return (
      <Notice title={t("Your roadmap could not be loaded")}>{error}</Notice>
    );
  if (roadmap === undefined) return <Skeleton className="h-52" />;

  if (!roadmap)
    return (
      <section className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-sun p-6 text-night sm:p-8">
        <div className="max-w-lg">
          <h2 className="text-3xl">{t("Where do you want to work?")}</h2>
          <p className="mt-2">
            {t(
              "Name a job. You get a route with weekly stops, projects and courses.",
            )}
          </p>
        </div>
        <Link
          href="/profile/roadmap"
          className="btn bg-night text-white hover:bg-brand"
        >
          {t("Plan my route")}
          <ArrowRightIcon className="size-5" aria-hidden />
        </Link>
      </section>
    );

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl">
          {t("Your route to {targetRole}", { targetRole: roadmap.targetRole })}
        </h2>
        <Link href="/profile/roadmap" className="link">
          {t("Open the roadmap")}
        </Link>
      </div>
      <RouteMap
        roadmap={roadmap}
        onSelect={(place) =>
          router.push(
            typeof place === "number"
              ? `/profile/roadmap?stop=${place}`
              : "/profile/roadmap",
          )
        }
      />
    </section>
  );
};

/** One measure, so one colour. The number stands next to each bar. */
const WantedSkills = ({ items }: { items: Dashboard["missingSkills"] }) => {
  const t = useT();
  const most = Math.max(...items.map(({ count }) => count));
  return (
    <section className="panel rounded-3xl p-6">
      <h2 className="text-2xl">{t("Learn these to match more")}</h2>
      <p className="mt-1 mb-5 text-sm text-muted">
        {t(
          "How many of your matching jobs ask for a skill you do not have yet",
        )}
      </p>
      <ul className="space-y-1">
        {items.map(({ skill, count }) => (
          <li key={skill}>
            <Link
              href={`/resources?search=${encodeURIComponent(skill)}`}
              title={t("{skill}: {count} jobs. Find a course.", {
                skill,
                count,
              })}
              className="-mx-2 block rounded-lg px-2 py-1.5 transition-colors hover:bg-canvas"
            >
              <span className="flex justify-between gap-3 text-sm">
                <span className="font-bold">{skill}</span>
                <span>
                  {t(count === 1 ? "{count} job" : "{count} jobs", { count })}
                </span>
              </span>
              <span className="mt-1.5 block h-2">
                <span
                  style={{ width: `${(count / most) * 100}%` }}
                  className="block h-full rounded-r bg-brand"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

const MatchRows = ({ matches }: { matches: JobMatch[] }) => {
  const t = useT();
  return (
    <ul className="divide-y divide-line">
      {matches.map(({ job, percent, missingSkills, reasons }) => (
        <li
          key={job._id}
          className="group relative flex items-center gap-4 py-4"
        >
          <JobLogo job={job} className="size-12 max-sm:hidden" />
          <div className="min-w-0 flex-1">
            <h3 className="leading-snug group-hover:text-brand">
              <Link
                href={`/job/${job._id}`}
                className="after:absolute after:inset-0"
              >
                {job.title}
              </Link>
            </h3>
            <p className="text-sm text-muted">
              {job.company}, {t(job.location)}. {t(job.jobType)}
            </p>
            <p className="mt-0.5 text-sm font-bold text-leaf">
              {reasons.map((reason) => translateReason(t, reason)).join(" · ")}
            </p>
            {missingSkills.length > 0 && (
              <p className="text-sm text-muted">
                {t("Missing:")} {missingSkills.join(", ")}
              </p>
            )}
            {!job.url && (
              <p className="text-sm text-muted">{t("Sample listing")}</p>
            )}
          </div>
          <MatchRing percent={percent} />
        </li>
      ))}
    </ul>
  );
};

const DashboardView = () => {
  const t = useT();
  const { user } = useAppSelector((state) => state.auth);
  const { data, error } = useDashboard();
  if (!user) return null;
  const matches = data?.recommendedJobs ?? [];
  // The large card is for a job you can really apply for, not for a sample.
  const best = matches.find(({ job }) => job.url) ?? matches[0];
  const others = matches.filter((match) => match !== best);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl sm:text-4xl">
          {t("Welcome, {value}", { value: user.fullName.split(" ")[0] })}
        </h1>
        <Form
          action="/jobs"
          className="flex w-full items-center gap-2 rounded-2xl border border-line bg-surface p-1.5 pl-4 shadow-card sm:w-96"
        >
          <MagnifyingGlassIcon
            className="size-5 shrink-0 text-brand"
            aria-hidden
          />
          <input
            name="search"
            type="search"
            maxLength={100}
            aria-label={t("Search all jobs")}
            placeholder={t("Search all jobs")}
            className="min-h-10 w-full min-w-0 bg-transparent placeholder:text-muted"
          />
          <button type="submit" className="btn btn-primary min-h-10">
            {t("Search")}
          </button>
        </Form>
      </header>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        {error ? (
          <Notice title={t("Your matches could not be loaded")}>{error}</Notice>
        ) : !data ? (
          <Skeleton className="h-80" />
        ) : best ? (
          <TopMatch match={best} />
        ) : (
          <Notice title={t("No matches yet")}>
            <Link href="/profile/skills" className="link">
              {t("Add more skills")}
            </Link>{" "}
            {t("to see which jobs fit you.")}
          </Notice>
        )}
        <ProfileCard user={user} />
      </div>

      <RouteCard />

      {data && (
        <>
          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
            {others.length > 0 && (
              <section className="panel rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-2xl">{t("Jobs for you")}</h2>
                  <Link href="/profile/recommendations" className="link">
                    {t("{jobs} matches", { jobs: data.totals.jobs })}
                  </Link>
                </div>
                <MatchRows matches={others.slice(0, 5)} />
              </section>
            )}
            {data.missingSkills.length > 0 && (
              <WantedSkills items={data.missingSkills} />
            )}
          </div>
          <section>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl">{t("Learn next")}</h2>
              <Link href="/resources" className="link">
                {t("All courses")}
              </Link>
            </div>
            <ResourceMatches data={data} max={3} />
          </section>
        </>
      )}
    </div>
  );
};

export default DashboardView;
