import type { Metadata } from "next";
import ExperienceForm from "@/components/profile/ExperienceForm";

export const metadata: Metadata = { title: "Experience" };

export default function Page() {
  return <ExperienceForm />;
}
