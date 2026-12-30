import type { Metadata } from "next";
import SkillGapView from "@/components/ai/SkillGapView";

export const metadata: Metadata = { title: "Skill Gap" };

export default async function Page({
  searchParams,
}: PageProps<"/profile/skill-gap">) {
  // Other pages can open this one with a job already filled in.
  const { role } = await searchParams;
  return (
    <SkillGapView
      startRole={typeof role === "string" ? role.slice(0, 80) : ""}
    />
  );
}
