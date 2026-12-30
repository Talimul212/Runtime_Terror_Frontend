import type { Metadata } from "next";
import type { ReactNode } from "react";
import PrivateRoute from "@/components/auth/PrivateRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";

// Private pages: keep them out of Google.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return (
    <PrivateRoute>
      <DashboardShell>{children}</DashboardShell>
    </PrivateRoute>
  );
}
