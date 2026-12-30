import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { bn } from "./bn";
import { LANG_COOKIE, makeT, type Lang, type Words } from "./translate";

/** The language that the visitor chose with the button in the menu. */
export const getLang = cache(async (): Promise<Lang> =>
  (await cookies()).get(LANG_COOKIE)?.value === "bn" ? "bn" : "en",
);

export const getWords = (lang: Lang): Words => (lang === "bn" ? bn : {});

/** For server components. In client components: useT(). */
export const getT = async () => {
  const lang = await getLang();
  return makeT(lang, getWords(lang));
};
