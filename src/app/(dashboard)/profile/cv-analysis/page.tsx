import type { Metadata } from "next";
import CvView from "@/components/ai/CvView";

export const metadata: Metadata = { title: "CV Check" };

export default function Page() {
  return <CvView />;
}
