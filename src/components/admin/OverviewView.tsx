"use client";

import {
  ArrowPathIcon,
  BookOpenIcon,
  BriefcaseIcon,
  FlagIcon,
  PlusIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Notice from "@/components/ui/Notice";
import { errorMessage, getAdminOverview, syncRealJobs } from "@/lib/api";
import type { AdminOverview } from "@/lib/types";
import { AdminHeader } from "./parts";

const formatTime = (value: string) =>
  new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

const Tiles = ({ data }: { data: AdminOverview }) => {
  const { jobs, users, resources, reports } = data;
  const tiles = [
    {
      name: "Open jobs",
      value: jobs.open,
      note: `${jobs.own} our own, ${jobs.hidden} hidden`,
      path: "/admin/jobs",
      icon: BriefcaseIcon,
      look: "bg-linear-to-br from-brand-deep to-brand text-white",
    },
    {
      name: "Users",
      value: users.total,
      note: `${users.newThisWeek} new in 7 days`,
      path: "/admin/users",
      icon: UsersIcon,
      look: "bg-sun text-night",
    },
    {
      name: "Courses",
      value: resources,
      note: "Used in matches and roadmaps",
      path: "/admin/resources",
      icon: BookOpenIcon,
      look: "bg-leaf text-white",
    },
    {
      name: "Reports",
      value: reports,
      note: reports ? "Waiting for you" : "Nothing to check",
      path: "/admin/reports",
      icon: FlagIcon,
      look: reports ? "bg-coral text-white" : "bg-night text-white",
    },
  ];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {tiles.map(({ name, value, note, path, icon: Icon, look }) => (
        <li key={name}>
          <Link
            href={path}
            className={`relative block overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-lift ${look}`}
          >
            <Icon
              className="absolute -right-4 -bottom-5 size-28 opacity-15"
              aria-hidden
            />
            <p className="font-bold">{name}</p>
            <p className="my-1 font-display text-5xl font-extrabold">{value}</p>
            <p className="text-sm font-medium">{note}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
};

const SkillDemand = ({ data }: { data: AdminOverview }) => {
  const most = Math.max(...data.skills.map(({ jobs }) => jobs), 1);
  return (
    <section className="panel rounded-3xl p-6 sm:p-7">
      <h2 className="text-2xl">Skills the jobs ask for</h2>
      <p className="mt-1 mb-5 text-muted">
        Many jobs but few people with the skill? A course about it helps most.
      </p>
      {data.skills.length === 0 ? (
        <p className="text-muted">There are no open jobs yet.</p>
      ) : (
        <ul className="space-y-4">
          {data.skills.map(({ name, jobs, users }) => (
            <li key={name}>
              <p className="mb-1.5 flex justify-between gap-4">
                <span className="font-bold">{name}</span>
                <span className="text-sm text-muted">
                  {jobs} {jobs === 1 ? "job" : "jobs"},{" "}
                  <span className={users ? "" : "font-bold text-coral"}>
                    {users === 0
                      ? "nobody has it"
                      : `${users} ${users === 1 ? "user has" : "users have"} it`}
                  </span>
                </span>
              </p>
              <div className="h-2.5 rounded-full bg-canvas" aria-hidden>
                <div
                  className="h-full rounded-full bg-brand"
                  style={{ width: `${(jobs / most) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const JobSource = ({
  data: { source },
  onSynced,
}: {
  data: AdminOverview;
  onSynced: () => Promise<void>;
}) => {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const handleSync = async () => {
    setBusy(true);
    setMessage("");
    try {
      const { added, removed, kept } = await syncRealJobs();
      setMessage(`${kept} jobs: ${added} new, ${removed} removed.`);
      await onSynced();
    } catch (reason) {
      setMessage(errorMessage(reason));
    }
    setBusy(false);
  };

  return (
    <section className="rounded-3xl bg-night p-6 text-white sm:p-7">
      <h2 className="text-2xl">Real jobs</h2>
      <p className="mt-2 text-white/85">
        From {source.name}, loaded by itself every few hours.
      </p>
      <p className="mt-4 font-bold text-sun">
        {source.syncedAt
          ? `Last time: ${formatTime(source.syncedAt)}`
          : "Not loaded yet"}
      </p>
      <button
        onClick={() => void handleSync()}
        disabled={busy}
        className="btn btn-sun mt-5 w-full"
      >
        <ArrowPathIcon
          className={`size-5 ${busy ? "animate-spin" : ""}`}
          aria-hidden
        />
        {busy ? "Loading jobs..." : "Load new jobs now"}
      </button>
      <p role="status" className="mt-3 text-sm font-medium">
        {message}
      </p>
    </section>
  );
};

const People = ({ data: { users, roadmaps } }: { data: AdminOverview }) => (
  <section className="panel rounded-3xl p-6 sm:p-7">
    <h2 className="text-2xl">How far users are</h2>
    <dl className="mt-4 space-y-3">
      {[
        ["Have an account", users.total],
        ["Added skills, so they get matches", users.withSkills],
        ["Made a roadmap", roadmaps],
      ].map(([name, value]) => (
        <div key={name} className="flex items-baseline justify-between gap-4">
          <dt className="text-muted">{name}</dt>
          <dd className="font-display text-2xl font-extrabold">{value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const OverviewView = () => {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(
    () =>
      getAdminOverview()
        .then(setData)
        .catch((reason) => setError(errorMessage(reason))),
    [],
  );
  useEffect(() => {
    void load();
  }, [load]);

  return (
    <>
      <AdminHeader
        title="Admin panel"
        text="Everything on SkillMatch at a glance."
      >
        <Link href="/admin/jobs?new=1" className="btn btn-sun">
          <PlusIcon className="size-5" aria-hidden />
          Add a job
        </Link>
      </AdminHeader>
      {error ? (
        <Notice title="Could not load the numbers">{error}</Notice>
      ) : !data ? (
        <div
          role="status"
          aria-label="Loading"
          className="h-96 animate-pulse rounded-3xl bg-line/60"
        />
      ) : (
        <>
          <Tiles data={data} />
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <SkillDemand data={data} />
            <div className="space-y-6">
              <JobSource data={data} onSynced={load} />
              <People data={data} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default OverviewView;
