import type { Metadata } from "next";
import RoadmapView from "@/components/ai/RoadmapView";

export const metadata: Metadata = { title: "Roadmap" };

export default async function Page({
  searchParams,
}: PageProps<"/profile/roadmap">) {
  // Other pages can open this one with a job filled in or a stop open.
  const { role, stop } = await searchParams;
  return (
    <RoadmapView
      startRole={typeof role === "string" ? role.slice(0, 80) : ""}
      startStop={
        typeof stop === "string" && /^\d$/.test(stop) ? Number(stop) : undefined
      }
    />
  );
}
