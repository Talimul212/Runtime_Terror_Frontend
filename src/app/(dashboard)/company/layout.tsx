import type { Metadata } from "next";
import type { ReactNode } from "react";
import PrivateRoute from "@/components/auth/PrivateRoute";
import RoleRoute from "@/components/auth/RoleRoute";
import DashboardShell from "@/components/dashboard/DashboardShell";

// Private pages: keep them out of Google.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function CompanyLayout({ children }: { children: ReactNode }) {
  return (
    <PrivateRoute>
      <DashboardShell>
        <RoleRoute role="company">{children}</RoleRoute>
      </DashboardShell>
    </PrivateRoute>
  );
}
