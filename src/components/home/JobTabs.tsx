"use client";

import { useState } from "react";
import JobItem from "@/components/listing/JobItem";
import { useT } from "@/lib/i18n/client";
import type { Job } from "@/lib/types";

export interface JobTab {
  name: string;
  jobs: Job[];
  total: number;
}

const JobTabs = ({ tabs }: { tabs: JobTab[] }) => {
  const t = useT();
  const [chosen, setChosen] = useState(tabs[0]!.name);
  const tab = tabs.find(({ name }) => name === chosen) ?? tabs[0]!;

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map(({ name, total }) => (
          <button
            key={name}
            onClick={() => setChosen(name)}
            aria-pressed={name === tab.name}
            className="chip"
          >
            {t(name)}
            <span className="font-medium opacity-80">
              {t("{count}", { count: total })}
            </span>
          </button>
        ))}
      </div>
      <div
        key={tab.name}
        className="grid animate-rise gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {tab.jobs.map((job) => (
          <JobItem key={job._id} job={job} />
        ))}
      </div>
    </>
  );
};

export default JobTabs;
