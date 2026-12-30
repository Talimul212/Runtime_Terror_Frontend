"use client";

import { useT } from "@/lib/i18n/client";
import Link from "next/link";
import JobItem from "@/components/listing/JobItem";
import ResourceItem from "@/components/listing/ResourceItem";
import Notice from "@/components/ui/Notice";
import type { Dashboard } from "@/lib/types";

const Empty = () => {
  const t = useT();
  return (
    <Notice title={t("No matches yet")}>
      <Link href="/profile/skills" className="link">
        {t("Add more skills")}
      </Link>{" "}
      {t("to see what fits you.")}
    </Notice>
  );
};

interface Props {
  data: Dashboard;
  /** Show only the best ones */
  max?: number;
}

export const JobMatches = ({ data, max }: Props) =>
  data.recommendedJobs.length === 0 ? (
    <Empty />
  ) : (
    <div className="grid gap-5 md:grid-cols-2">
      {data.recommendedJobs
        .slice(0, max)
        .map(({ job, percent, matchedSkills, reasons }) => (
          <JobItem
            key={job._id}
            job={job}
            percent={percent}
            matchedSkills={matchedSkills}
            reasons={reasons}
          />
        ))}
    </div>
  );

export const ResourceMatches = ({ data, max }: Props) =>
  data.recommendedResources.length === 0 ? (
    <Empty />
  ) : (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {data.recommendedResources
        .slice(0, max)
        .map(({ resource, matchedSkills, reasons }) => (
          <ResourceItem
            key={resource._id}
            resource={resource}
            matchedSkills={matchedSkills}
            reasons={reasons}
          />
        ))}
    </div>
  );
