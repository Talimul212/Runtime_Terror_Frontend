"use client";

import { useT } from "@/lib/i18n/client";
import AiToolCards from "./AiToolCards";

/** Below the form of an AI page, as long as there is no result. */
const OtherTools = ({ except }: { except: string }) => {
  const t = useT();
  return (
    <section className="mt-10 print:hidden">
      <h2 className="mb-5 text-2xl">{t("More tools for you")}</h2>
      <AiToolCards except={except} />
    </section>
  );
};

export default OtherTools;
