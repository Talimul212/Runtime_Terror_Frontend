export const LANGS = ["en", "bn"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_COOKIE = "lang";

/** English text and its translation */
export type Words = Record<string, string>;
export type Translate = (
  text: string,
  values?: Record<string, string | number>,
) => string;

/**
 * The English text itself is the key: t("{count} jobs", { count: 5 }).
 * A text without a translation stays English.
 */
export const makeT =
  (lang: Lang, words: Words): Translate =>
  (text, values) =>
    (words[text] ?? text).replace(/\{(\w+)\}/g, (whole, name: string) => {
      const value = values?.[name];
      if (value === undefined) return whole;
      return typeof value === "number" ? formatNumber(value, lang) : value;
    });

export const locale = (lang: Lang) => (lang === "bn" ? "bn-BD" : "en-GB");

export const formatNumber = (value: number, lang: Lang) =>
  value.toLocaleString(locale(lang));

/** The backend writes "Matches: HTML, CSS" or "Your track: Design". */
export const translateReason = (t: Translate, reason: string) => {
  const [name, ...rest] = reason.split(": ");
  return rest.length === 0
    ? t(reason)
    : `${t(name!)}: ${rest
        .join(": ")
        .split(", ")
        .map((item) => t(item))
        .join(", ")}`;
};
