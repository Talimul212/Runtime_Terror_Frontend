"use client";

import { useT } from "@/lib/i18n/client";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import mark from "@/assets/logocrop.png";
import AccessBar from "@/components/layout/AccessBar";
import { useAppSelector } from "@/store";
import { adminMenu, companyMenu, menu } from "./menu";

const Sidebar = ({ onChoose }: { onChoose?: () => void }) => {
  const t = useT();
  const pathname = usePathname();
  const role = useAppSelector((state) => state.auth.user?.role);
  const groups = pathname.startsWith("/admin")
    ? adminMenu
    : role === "company"
      ? companyMenu
      : menu;
  return (
    <nav
      aria-label={t("Dashboard")}
      className="flex flex-col gap-4 px-3 py-4 text-white"
    >
      <Link
        href="/"
        className="flex items-center gap-2 px-3 font-display text-xl font-extrabold"
      >
        <span className="grid size-10 place-items-center rounded-xl bg-white">
          <Image src={mark} alt="" className="h-8 w-auto" />
        </span>
        SkillMatch
      </Link>
      {groups.map(({ title, links }) => (
        <div key={title}>
          {title && (
            <p className="mb-1 px-3 text-sm font-medium text-white/60">
              {t(title)}
            </p>
          )}
          <ul className="space-y-0.5">
            {links.map(({ name, path, icon: Icon }) => {
              const active = pathname === path;
              return (
                <li key={path}>
                  <Link
                    href={path}
                    onClick={onChoose}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-10 items-center gap-3 rounded-xl px-3 font-medium transition-colors ${
                      active
                        ? "bg-sun text-night"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden />
                    {t(name)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
};

/** The frame of all private pages: access bar on top, menu on the left. */
const DashboardShell = ({ children }: { children: ReactNode }) => {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-night print:bg-white">
      <AccessBar>
        <button
          onClick={() => setOpen(true)}
          aria-label={t("Open menu")}
          className="grid size-10 place-items-center lg:hidden"
        >
          <Bars3Icon className="size-6" />
        </button>
      </AccessBar>
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] print:block">
        <aside className="sticky top-10 h-[calc(100vh-2.5rem)] overflow-y-auto [scrollbar-color:#33416b_transparent] [scrollbar-width:thin] max-lg:hidden print:hidden">
          <Sidebar />
        </aside>
        <main className="min-h-[calc(100vh-2.5rem)] bg-canvas px-4 py-6 sm:px-8 sm:py-8 lg:rounded-tl-[2rem] print:min-h-0 print:bg-white print:p-0">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      <Dialog open={open} onClose={setOpen} className="relative z-60 lg:hidden">
        <DialogBackdrop className="fixed inset-0 bg-night/60" />
        <DialogPanel className="fixed inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto bg-night [scrollbar-color:#33416b_transparent] [scrollbar-width:thin]">
          <button
            onClick={() => setOpen(false)}
            aria-label={t("Close menu")}
            className="absolute top-4 right-3 grid size-11 place-items-center text-white"
          >
            <XMarkIcon className="size-6" />
          </button>
          <Sidebar onChoose={() => setOpen(false)} />
        </DialogPanel>
      </Dialog>
    </div>
  );
};

export default DashboardShell;
