import type { Metadata } from "next";
import CvBuilder from "@/components/ai/CvBuilder";

export const metadata: Metadata = { title: "My CV" };

export default function Page() {
  return <CvBuilder />;
}
