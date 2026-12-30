import type { Metadata } from "next";
import CompanyJobs from "@/components/company/CompanyJobs";

export const metadata: Metadata = { title: "Our jobs" };

export default function Page() {
  return <CompanyJobs />;
}
