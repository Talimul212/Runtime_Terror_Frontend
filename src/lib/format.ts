import { locale, type Lang, type Translate } from "./i18n/translate";
import type { Salary } from "./types";

const DAY_MS = 24 * 3_600_000;

/** Fixed locale and time zone, so server and browser always print the same date. */
export const formatDate = (value: string, lang: Lang = "en") =>
  value &&
  new Date(value).toLocaleDateString(locale(lang), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const daysSince = (value: string) =>
  Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / DAY_MS));

export const isNew = (value?: string) => Boolean(value && daysSince(value) < 3);

export const timeAgo = (value: string, t: Translate) => {
  const days = daysSince(value);
  if (days === 0) return t("Today");
  if (days === 1) return t("Yesterday");
  if (days < 14) return t("{count} days ago", { count: days });
  return t("{count} weeks ago", { count: Math.floor(days / 7) });
};

/** Full days until a date, never less than 0 */
export const daysUntil = (value: string) =>
  Math.max(0, Math.floor((new Date(value).getTime() - Date.now()) / DAY_MS));

const PERIODS: Record<string, string> = {
  hourly: "{amount} an hour",
  daily: "{amount} a day",
  weekly: "{amount} a week",
  monthly: "{amount} a month",
  annual: "{amount} a year",
};

export const formatSalary = (
  { min, max, currency, period }: Salary,
  t: Translate,
  lang: Lang,
) => {
  const money = new Intl.NumberFormat(locale(lang), {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  });
  const amount = min === max ? money.format(min) : money.formatRange(min, max);
  return t(PERIODS[period] ?? "{amount}", { amount });
};

export const formatLength = (minutes: number, t: Translate) => {
  if (minutes < 60) return t("{count} min", { count: minutes });
  const hours = Math.round(minutes / 60);
  return hours === 1 ? t("1 hour") : t("{count} hours", { count: hours });
};

/** Short text for a page's meta description. */
export const summary = (text: string, max = 155) => {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
};

export const stopWeeks = (
  { startWeek, endWeek }: { startWeek: number; endWeek: number },
  t: Translate,
) =>
  startWeek === endWeek
    ? t("Week {start}", { start: startWeek })
    : t("Weeks {start} to {end}", { start: startWeek, end: endWeek });
