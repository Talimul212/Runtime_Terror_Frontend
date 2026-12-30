import type { Metadata } from "next";
import RecommendationsView from "@/components/profile/RecommendationsView";

export const metadata: Metadata = { title: "Matches" };

export default function Page() {
  return <RecommendationsView />;
}
