"use client";

import { useEffect, useState } from "react";
import Notice from "@/components/ui/Notice";
import { errorMessage, getImpact } from "@/lib/api";
import type { Count, Impact } from "@/lib/types";
import { AdminHeader } from "./parts";

const share = (part: number, all: number) =>
  all === 0 ? 0 : Math.round((part / all) * 100);

/** One measure, so one colour. The number stands next to each bar. */
const Bars = ({
  title,
  text,
  items,
  unit,
  tone,
}: {
  title: string;
  text: string;
  items: Count[];
  /** What is counted, for one and for many */
  unit: [string, string];
  tone: string;
}) => {
  const most = Math.max(...items.map(({ count }) => count), 1);
  return (
    <section className="panel rounded-3xl p-6 sm:p-7">
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-1 mb-5 text-muted">{text}</p>
      {items.length === 0 ? (
        <p className="text-muted">Nothing to count yet.</p>
      ) : (
        <ul className="space-y-3.5">
          {items.map(({ name, count }) => (
            <li key={name}>
              <p className="mb-1.5 flex justify-between gap-4">
                <span className="font-bold">{name}</span>
                <span className="text-sm text-muted">
                  {count} {unit[count === 1 ? 0 : 1]}
                </span>
              </p>
              <div className="h-2.5" aria-hidden>
                <div
                  className={`h-full rounded-r ${tone}`}
                  style={{ width: `${(count / most) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const Report = ({ data }: { data: Impact }) => {
  const { users, suggestions, courses, openToAll } = data;
  const tiles = [
    {
      name: "Users analyzed",
      value: users.analyzed,
      note: `Of ${users.total} accounts. They added at least one skill.`,
      look: "bg-linear-to-br from-brand-deep to-brand text-white",
    },
    {
      name: "Jobs suggested",
      value: suggestions.total,
      note: `About ${suggestions.perUser} for each analyzed user, from today's jobs`,
      look: "bg-sun text-night",
    },
    {
      name: "Users with a good match",
      value: suggestions.withGoodMatch,
      note: "At least one open job fits by 50% or more",
      look: "bg-leaf text-white",
    },
    {
      name: "Free courses",
      value: courses.free,
      note: `${courses.bangla} courses are in Bangla`,
      look: "bg-night text-white",
    },
  ];
  const access = [
    ["Can be done from any district (remote)", openToAll.remote],
    ["Need no experience (fresher)", openToAll.forFreshers],
  ] as const;

  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map(({ name, value, note, look }) => (
          <li key={name} className={`rounded-3xl p-6 ${look}`}>
            <p className="font-bold">{name}</p>
            <p className="my-1 font-display text-5xl font-extrabold">{value}</p>
            <p className="text-sm font-medium">{note}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <Bars
          title="Skills most in demand"
          text="How many open jobs ask for the skill"
          items={data.demand}
          unit={["job", "jobs"]}
          tone="bg-brand"
        />
        <Bars
          title="Common gaps"
          text="How many users miss the skill for the jobs they are closest to"
          items={data.gaps}
          unit={["user", "users"]}
          tone="bg-coral"
        />
        <Bars
          title="Career tracks of the users"
          text="What young people here want to do"
          items={data.tracks}
          unit={["user", "users"]}
          tone="bg-violet"
        />
        <section className="panel rounded-3xl p-6 sm:p-7">
          <h2 className="text-2xl">Who can get these jobs</h2>
          <p className="mt-1 mb-5 text-muted">
            Of {openToAll.jobs} open jobs, how many are within reach for people
            outside big cities and without experience
          </p>
          <dl className="space-y-5">
            {access.map(([name, count]) => (
              <div key={name}>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-bold">{name}</dt>
                  <dd className="font-display text-2xl font-extrabold">
                    {share(count, openToAll.jobs)}%
                  </dd>
                </div>
                <div className="mt-1.5 h-2.5 rounded-r bg-canvas" aria-hidden>
                  <div
                    className="h-full rounded-r bg-leaf"
                    style={{ width: `${share(count, openToAll.jobs)}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-line pt-4 text-muted">
            {users.roadmaps} users made a roadmap, {users.checkedCvs} saved
            their CV text.
          </p>
        </section>
      </div>
      <p className="mt-6 text-sm text-muted">
        Computed now from the open jobs and the profiles. No names are used.
      </p>
    </>
  );
};

/** What SkillMatch does for UN Sustainable Development Goal 8. */
const ImpactView = () => {
  const [data, setData] = useState<Impact | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getImpact()
      .then((result) => active && setData(result))
      .catch((reason) => active && setError(errorMessage(reason)));
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <AdminHeader
        title="SDG 8 impact"
        text="Decent work for young people, in numbers from this website."
      />
      {error ? (
        <Notice title="Could not load the numbers">{error}</Notice>
      ) : !data ? (
        <div
          role="status"
          aria-label="Loading"
          className="h-96 animate-pulse rounded-3xl bg-line/60"
        />
      ) : (
        <Report data={data} />
      )}
    </>
  );
};

export default ImpactView;
