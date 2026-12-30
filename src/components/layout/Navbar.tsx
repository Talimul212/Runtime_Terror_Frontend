"use client";

import { useT } from "@/lib/i18n/client";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store";
import LangSwitch from "./LangSwitch";
import Logo from "./Logo";

/** The same for everyone. What belongs to an account is in the access bar above. */
const links = [
  { name: "Jobs", href: "/jobs" },
  { name: "Resources", href: "/resources" },
  { name: "How it works", href: "/about" },
  { name: "Career guides", href: "/blog" },
];

const Navbar = () => {
  const t = useT();
  const pathname = usePathname();
  const { token, ready } = useAppSelector((state) => state.auth);
  // /job/123 belongs to Jobs, /resource/123 to Resources
  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    pathname.startsWith(`${href.replace(/s$/, "")}/`);
  const linkClass = (href: string) =>
    `rounded-xl px-4 py-2.5 font-bold transition-colors ${
      isActive(href) ? "bg-brand-soft text-brand" : "hover:text-brand"
    }`;

  const account = !token && (
    <>
      <Link href="/login" className="btn btn-quiet">
        {t("Log in")}
      </Link>
      <Link href="/register" className="btn btn-primary">
        {t("Sign up")}
      </Link>
    </>
  );

  return (
    <Disclosure
      as="nav"
      // The access bar of a logged-in user is above it.
      className={`sticky z-40 border-b border-line bg-surface ${token ? "top-10" : "top-0"}`}
    >
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Logo />
        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={linkClass(href)}
            >
              {t(name)}
            </Link>
          ))}
        </div>
        <LangSwitch className="min-h-11 rounded-xl px-3 hover:bg-brand-soft hover:text-brand max-md:ml-auto" />
        {/* Hidden until the saved login is read, so the wrong buttons never flash */}
        {account && (
          <div
            className={`hidden items-center gap-2 md:flex ${ready ? "" : "invisible"}`}
          >
            {account}
          </div>
        )}
        <DisclosureButton className="group grid size-11 place-items-center rounded-full md:hidden">
          <span className="sr-only">{t("Open main menu")}</span>
          <Bars3Icon className="size-6 group-data-open:hidden" />
          <XMarkIcon className="hidden size-6 group-data-open:block" />
        </DisclosureButton>
      </div>
      <DisclosurePanel className="border-t border-line md:hidden">
        <div className="wrap flex flex-col gap-1 py-4">
          {links.map(({ name, href }) => (
            <DisclosureButton
              key={href}
              as={Link}
              href={href}
              className={linkClass(href)}
            >
              {t(name)}
            </DisclosureButton>
          ))}
          {account && <div className="mt-3 flex gap-2">{account}</div>}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
};

export default Navbar;
