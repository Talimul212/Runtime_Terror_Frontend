"use client";

import { PlayCircleIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useT } from "@/lib/i18n/client";
import type { Course } from "@/lib/types";

/** Courses from our own list that teach a skill. */
const CourseLinks = ({ courses }: { courses: Course[] }) => {
  const t = useT();
  return (
    <ul className="space-y-1.5">
      {courses.map(({ _id, title, platform, cost }) => (
        <li key={_id}>
          <Link
            href={`/resource/${_id}`}
            className="flex items-center gap-2 font-bold text-brand hover:underline"
          >
            <PlayCircleIcon className="size-5 shrink-0" aria-hidden />
            <span>
              {title}{" "}
              <span className="font-medium text-muted">
                {platform}, {t(cost)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default CourseLinks;
