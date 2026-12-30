import type { Metadata } from "next";
import AdminResources from "@/components/admin/AdminResources";

export const metadata: Metadata = { title: "Manage courses" };

export default function Page() {
  return <AdminResources />;
}
