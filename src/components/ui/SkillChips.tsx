"use client";

import { CheckCircleIcon } from "@heroicons/react/16/solid";
import { useT } from "@/lib/i18n/client";

interface Props {
  skills: string[];
  /** Skills the user has: shown filled, with a tick. */
  matched?: string[];
  /** How many skills are left out */
  more?: number;
}

const SkillChips = ({ skills, matched = [], more = 0 }: Props) => {
  const t = useT();
  return (
    <ul className="flex flex-wrap gap-1.5">
      {skills.map((skill) =>
        matched.includes(skill) ? (
          <li
            key={skill}
            className="inline-flex items-center gap-1 rounded-lg bg-leaf-soft py-1 pr-2.5 pl-1.5 text-sm font-bold text-leaf"
          >
            <CheckCircleIcon
              className="size-4"
              aria-label={t("You have this skill:")}
            />
            {skill}
          </li>
        ) : (
          <li
            key={skill}
            className="rounded-lg bg-canvas px-2.5 py-1 text-sm font-medium text-muted"
          >
            {skill}
          </li>
        ),
      )}
      {more > 0 && (
        <li className="px-1.5 py-1 text-sm font-medium text-muted">
          {t("+{count} more", { count: more })}
        </li>
      )}
    </ul>
  );
};

export default SkillChips;
