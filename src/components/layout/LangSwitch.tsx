"use client";

import { LanguageIcon } from "@heroicons/react/20/solid";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useLang } from "@/lib/i18n/client";
import { LANG_COOKIE } from "@/lib/i18n/translate";

const saveLang = (lang: string) => {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
};

/** Shows the name of the other language, in that language. */
const LangSwitch = ({ className = "" }: { className?: string }) => {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next = useLang() === "bn" ? "en" : "bn";

  return (
    <button
      lang={next}
      disabled={pending}
      onClick={() => {
        saveLang(next);
        startTransition(() => router.refresh());
      }}
      className={`inline-flex items-center gap-1.5 font-bold ${className}`}
    >
      <LanguageIcon className="size-5" aria-hidden />
      {next === "bn" ? "বাংলা" : "English"}
    </button>
  );
};

export default LangSwitch;
