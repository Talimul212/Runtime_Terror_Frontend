"use client";

import { useT } from "@/lib/i18n/client";
import Link from "next/link";

const NeedSkills = () => {
  const t = useT();
  return (
    <div>
      <h2 className="text-2xl">{t("Add your skills first")}</h2>
      <p className="mt-2 mb-5 text-muted">
        {t("The AI starts from the skills in your profile.")}
      </p>
      <Link href="/profile/skills" className="btn btn-primary">
        {t("Add skills")}
      </Link>
    </div>
  );
};

export default NeedSkills;
