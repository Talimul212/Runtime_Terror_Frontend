"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import Notice from "@/components/ui/Notice";
import { errorMessage, getMe } from "@/lib/api";
import { useT } from "@/lib/i18n/client";
import { homePath } from "@/lib/roles";
import type { UserRole } from "@/lib/types";
import { useAppDispatch, useAppSelector } from "@/store";
import { setUser } from "@/store/authSlice";

/**
 * Shows pages only to one role, such as the admin pages. It asks the backend, because the saved
 * login may be older than the role. The backend protects the data itself.
 */
const TITLES = {
  admin: "This page is only for admins",
  company: "This page is only for companies",
};

const RoleRoute = ({
  role,
  children,
}: {
  role: Exclude<UserRole, "user">;
  children: ReactNode;
}) => {
  const t = useT();
  const me = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const [access, setAccess] = useState<"checking" | "yes" | "no">("checking");
  const [error, setError] = useState("");

  useEffect(() => {
    getMe()
      .then((user) => {
        dispatch(setUser(user));
        setAccess(user.role === role ? "yes" : "no");
      })
      .catch((reason) => setError(errorMessage(reason)));
  }, [dispatch, role]);

  if (access === "yes") return children;
  if (error)
    return <Notice title={t("Could not open the page")}>{error}</Notice>;
  if (access === "checking")
    return <p className="text-muted">{t("Loading...")}</p>;
  return (
    <Notice title={t(TITLES[role])}>
      <Link href={homePath(me)} className="link">
        {t("Go to your dashboard")}
      </Link>
    </Notice>
  );
};

export default RoleRoute;
