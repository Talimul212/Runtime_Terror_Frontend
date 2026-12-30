import { formatNumber, type Lang } from "@/lib/i18n/translate";

/** Counts from 0 to the number, with CSS only. Screen readers get the number itself. */
const CountUp = ({ value, lang }: { value: number; lang: Lang }) => (
  <>
    <span className="sr-only">{formatNumber(value, lang)}</span>
    <span
      aria-hidden
      className={lang === "bn" ? "count-up count-up-bn" : "count-up"}
      style={{ "--count": value } as React.CSSProperties}
    />
  </>
);

export default CountUp;
