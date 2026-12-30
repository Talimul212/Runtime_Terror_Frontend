import type { Metadata } from "next";
import study from "@/assets/photos/study.jpg";
import TagEditor from "@/components/profile/TagEditor";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = { title: "Skills" };

const groups = [
  {
    name: "Web and code",
    look: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python", "Git"],
  },
  {
    name: "Data and office",
    look: "Data",
    items: ["Excel", "Google Sheets", "SQL", "Data Entry", "Research"],
  },
  {
    name: "Design and marketing",
    look: "Design",
    items: [
      "Figma",
      "Canva",
      "SEO",
      "Content Writing",
      "Social Media Marketing",
      "Video Editing",
    ],
  },
  {
    name: "Working with people",
    look: "Soft Skills",
    items: [
      "Communication",
      "English",
      "Customer Service",
      "Sales",
      "Teaching",
      "Problem Solving",
    ],
  },
];

export default async function Page() {
  const t = await getT();
  return (
    <TagEditor
      field="skills"
      title={t("Your skills")}
      text={t(
        "Add tools, languages and soft skills. Jobs that ask for them move up in your matches.",
      )}
      photo={study}
      label={t("Add a skill")}
      placeholder={t("For example: JavaScript, Communication")}
      groups={groups}
    />
  );
}
