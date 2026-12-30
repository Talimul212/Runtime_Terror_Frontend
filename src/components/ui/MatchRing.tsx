"use client";

import { useT } from "@/lib/i18n/client";
import ProgressRing from "./ProgressRing";

/** Ring with the match of a job in percent. */
const MatchRing = ({
  percent,
  className = "size-16",
}: {
  percent: number;
  className?: string;
}) => {
  const t = useT();
  return (
    <ProgressRing
      value={percent}
      max={100}
      label={t("{percent}% match", { percent })}
      className={className}
      track="stroke-leaf-soft"
    >
      {t("{percent}%", { percent })}
    </ProgressRing>
  );
};

export default MatchRing;
