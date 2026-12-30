import type { User, UserRole } from "./types";

/** The first page after login, and where "Dashboard" leads. */
const HOME: Record<UserRole, string> = {
  user: "/profile/overview",
  company: "/company/jobs",
  admin: "/admin/overview",
};

export const homePath = (user: User | null) => HOME[user?.role ?? "user"];
