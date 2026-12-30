import type { Metadata } from "next";
import workshop from "@/assets/photos/workshop.jpg";
import FinalCall from "@/components/home/FinalCall";
import GuideItem from "@/components/listing/GuideItem";
import PageHeader from "@/components/ui/PageHeader";
import { getGuides } from "@/lib/guides";
import { getLang, getT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Career Guides",
  description:
    "Short guides for a first job: CV, interview, remote work, LinkedIn, skill gaps and fake job offers.",
  alternates: { canonical: "/blog" },
};

export default async function Page() {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  return (
    <>
      <PageHeader
        photo={workshop}
        title={t("Career guides")}
        text={t("Short, practical reading for your first job search.")}
      />
      <div className="wrap grid gap-6 py-14 md:grid-cols-2 lg:grid-cols-3">
        {getGuides(lang).map((guide, index, { length }) => (
          <GuideItem
            key={guide.slug}
            guide={guide}
            large={index === 0}
            // Five cards follow the large one: the last one fills the row.
            className={
              index === length - 1 && length % 3 === 0
                ? "lg:col-span-2 lg:flex-row lg:[&>div]:w-1/2 lg:[&>div:first-child]:aspect-auto"
                : ""
            }
          />
        ))}
      </div>
      <FinalCall />
    </>
  );
}
