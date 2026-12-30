import type { Metadata } from "next";
import AdminJobs from "@/components/admin/AdminJobs";

export const metadata: Metadata = { title: "Manage jobs" };

export default async function Page({ searchParams }: PageProps<"/admin/jobs">) {
  // "Add a job" on the overview opens the form at once.
  return <AdminJobs startNew={(await searchParams).new !== undefined} />;
}
