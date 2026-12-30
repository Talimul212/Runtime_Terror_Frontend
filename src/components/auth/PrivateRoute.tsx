"use client";

import { useT } from "@/lib/i18n/client";
import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store";

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const t = useT();
  const router = useRouter();
  const { token, ready } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (ready && !token) router.replace("/login");
  }, [ready, token, router]);

  if (!token) return <div className="p-6 min-h-screen">{t("Loading...")}</div>;
  return children;
};

export default PrivateRoute;
