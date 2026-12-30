"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { makeT, type Lang, type Words } from "./translate";

const LangContext = createContext<{ lang: Lang; words: Words }>({
  lang: "en",
  words: {},
});

/** The layout gives the words, so a visitor only loads the language in use. */
export const LangProvider = ({
  lang,
  words,
  children,
}: {
  lang: Lang;
  words: Words;
  children: ReactNode;
}) => {
  const value = useMemo(() => ({ lang, words }), [lang, words]);
  return <LangContext value={value}>{children}</LangContext>;
};

export const useLang = () => useContext(LangContext).lang;

export const useT = () => {
  const { lang, words } = useContext(LangContext);
  return useMemo(() => makeT(lang, words), [lang, words]);
};
