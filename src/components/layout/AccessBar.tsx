"use client";

import { useT } from "@/lib/i18n/client";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  ArrowRightStartOnRectangleIcon,
  HomeIcon,
  MapIcon,
  PlusIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
  StarIcon,
  UserIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { newItems } from "@/components/dashboard/menu";
import LangSwitch from "./LangSwitch";
import Avatar from "@/components/ui/Avatar";
import { useLogout } from "@/hooks/useLogout";
import { homePath } from "@/lib/roles";
import { useAppSelector } from "@/store";

const item =
  "flex h-10 items-center gap-1.5 px-2.5 text-sm whitespace-nowrap font-medium transition-colors hover:bg-white/10 hover:text-sun data-open:bg-white/10 data-open:text-sun";
const menuItem =
  "flex min-h-10 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium data-focus:bg-brand-soft data-focus:text-brand";
const menuPanel =
  "z-60 w-52 rounded-xl border border-line bg-surface p-1.5 text-ink shadow-lift [--anchor-gap:4px]";

/** Slim bar on top of every page, only for a logged-in user. */
const AccessBar = ({ children }: { children?: ReactNode }) => {
  const t = useT();
  const user = useAppSelector((state) => state.auth.user);
  const pathname = usePathname();
  const inAdmin = pathname.startsWith("/admin");
  const inDashboard =
    inAdmin ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/company");
  const logout = useLogout();
  if (!user) return null;

  const isCompany = user.role === "company";
  const main = inDashboard
    ? { name: "Visit site", path: "/", icon: HomeIcon }
    : { name: "Dashboard", path: homePath(user), icon: Squares2X2Icon };

  return (
    <div className="sticky top-0 z-50 h-10 bg-night text-white print:hidden">
      <nav
        aria-label={t("Access bar")}
        className="flex h-full items-center px-1 sm:px-3"
      >
        {children}
        {[
          main,
          // On the website, "Dashboard" already leads to the admin panel.
          ...(user.role === "admin" && inDashboard && !inAdmin
            ? [
                {
                  name: "Admin",
                  path: "/admin/overview",
                  icon: ShieldCheckIcon,
                },
              ]
            : []),
          // A company is not looking for work.
          ...(isCompany
            ? []
            : [
                {
                  name: "My matches",
                  path: "/profile/recommendations",
                  icon: StarIcon,
                },
                { name: "Roadmap", path: "/profile/roadmap", icon: MapIcon },
              ]),
        ].map(({ name, path, icon: Icon }) => (
          <Link key={path} href={path} className={item}>
            <Icon className="size-4.5" aria-hidden />
            <span className={path === main.path ? "" : "max-sm:sr-only"}>
              {t(name)}
            </span>
          </Link>
        ))}
        {!isCompany && (
          <Menu>
            <MenuButton className={item}>
              <PlusIcon className="size-4.5" aria-hidden />
              <span className="max-sm:sr-only">{t("New")}</span>
            </MenuButton>
            <MenuItems anchor="bottom start" className={menuPanel}>
              {newItems.map(({ name, path, icon: Icon }) => (
                <MenuItem key={path}>
                  <Link href={path} className={menuItem}>
                    <Icon className="size-4.5" aria-hidden />
                    {t(name)}
                  </Link>
                </MenuItem>
              ))}
            </MenuItems>
          </Menu>
        )}

        {/* The other pages have this button in the menu below */}
        {inDashboard && <LangSwitch className={`${item} ml-auto`} />}
        <Menu>
          <MenuButton
            className={`${item} min-w-0 ${inDashboard ? "" : "ml-auto"}`}
          >
            <span className="truncate max-sm:sr-only">
              {t("Hi, {fullName}", { fullName: user.fullName })}
            </span>
            <Avatar name={user.fullName} />
          </MenuButton>
          <MenuItems anchor="bottom end" className={menuPanel}>
            <div className="px-3 py-2">
              <p className="truncate font-bold">{user.fullName}</p>
              <p className="truncate text-sm text-muted">{user.email}</p>
            </div>
            {!isCompany && (
              <MenuItem>
                <Link href="/profile/details" className={menuItem}>
                  <UserIcon className="size-4.5" aria-hidden />
                  {t("Edit profile")}
                </Link>
              </MenuItem>
            )}
            <MenuItem>
              <button onClick={logout} className={menuItem}>
                <ArrowRightStartOnRectangleIcon
                  className="size-4.5"
                  aria-hidden
                />
                {t("Log out")}
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
      </nav>
    </div>
  );
};

export default AccessBar;
