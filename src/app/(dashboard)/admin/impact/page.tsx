import type { Metadata } from "next";
import ImpactView from "@/components/admin/ImpactView";

export const metadata: Metadata = { title: "SDG 8 impact" };

export default function Page() {
  return <ImpactView />;
}
