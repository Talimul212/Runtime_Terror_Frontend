import type { Metadata } from "next";
import friends from "@/assets/photos/friends.jpg";
import TagEditor from "@/components/profile/TagEditor";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = { title: "Interests" };

const groups = [
  {
    name: "Build things",
    look: "Programming",
    items: ["Frontend", "Backend", "Mobile", "Cybersecurity"],
  },
  {
    name: "Find answers",
    look: "Data",
    items: ["Data Analysis", "Machine Learning", "Research", "Testing"],
  },
  {
    name: "Create",
    look: "Design",
    items: ["UI/UX Design", "Graphic Design", "Writing", "Video"],
  },
  {
    name: "Lead and sell",
    look: "Management",
    items: ["Project Management", "Marketing", "Sales", "Customer Support"],
  },
];

export default async function Page() {
  const t = await getT();
  return (
    <TagEditor
      field="careerInterests"
      title={t("Career interests")}
      text={t(
        "Topics you want to work in or learn about, even if you do not have the skill yet.",
      )}
      photo={friends}
      focus="50% 25%"
      label={t("Add an interest or a target role")}
      placeholder={t("For example: Data Analysis, Junior QA Tester")}
      groups={groups}
    />
  );
}
