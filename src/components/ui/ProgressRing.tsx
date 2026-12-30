import type { ReactNode } from "react";

interface Props {
  value: number;
  max: number;
  label: string;
  children: ReactNode;
  className?: string;
  /** Classes of the empty part and the filled part */
  track?: string;
  fill?: string;
}

const ProgressRing = ({
  value,
  max,
  label,
  children,
  className = "size-24",
  track = "stroke-line",
  fill = "stroke-leaf-bright",
}: Props) => (
  <span
    role="img"
    aria-label={label}
    className={`relative grid shrink-0 place-items-center ${className}`}
  >
    <svg
      viewBox="0 0 36 36"
      className="absolute inset-0 -rotate-90"
      aria-hidden
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        fill="none"
        strokeWidth="3.5"
        className={track}
      />
      {value > 0 && (
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          pathLength={max || 1}
          strokeDasharray={`${value} ${max || 1}`}
          className={`transition-[stroke-dasharray] duration-700 ${fill}`}
        />
      )}
    </svg>
    <span className="font-display font-extrabold">{children}</span>
  </span>
);

export default ProgressRing;
