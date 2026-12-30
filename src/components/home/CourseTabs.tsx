"use client";

import { useState } from "react";
import ResourceItem from "@/components/listing/ResourceItem";
import { useT } from "@/lib/i18n/client";
import type { Resource } from "@/lib/types";

const SHOWN = 8;
const ALL = "All";
const BANGLA = "In Bangla";

/** Free courses, to look through by field or in Bangla. */
const CourseTabs = ({ courses }: { courses: Resource[] }) => {
  const t = useT();
  const [chosen, setChosen] = useState(ALL);
  const bangla = courses.filter((item) => item.language === "Bangla");
  const groups = Map.groupBy(courses, (item) => item.category ?? "Other");
  // The fields with the most courses first
  const fields = [...groups]
    .filter(([, items]) => items.length >= 3)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 9)
    .map(([name]) => name);
  const shown =
    chosen === ALL
      ? courses
      : chosen === BANGLA
        ? bangla
        : (groups.get(chosen) ?? []);

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-2">
        {[ALL, ...(bangla.length > 0 ? [BANGLA] : []), ...fields].map(
          (name) => (
            <button
              key={name}
              onClick={() => setChosen(name)}
              aria-pressed={name === chosen}
              className="chip"
            >
              {t(name)}
            </button>
          ),
        )}
      </div>
      <div
        key={chosen}
        className="grid animate-rise gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {shown.slice(0, SHOWN).map((resource) => (
          <ResourceItem key={resource._id} resource={resource} />
        ))}
      </div>
    </>
  );
};

export default CourseTabs;
