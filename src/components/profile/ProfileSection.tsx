"use client";

import { CheckCircleIcon } from "@heroicons/react/20/solid";
import {
  FolderIcon,
  HeartIcon,
  IdentificationIcon,
  LightBulbIcon,
  UserIcon,
} from "@heroicons/react/24/solid";
import type { StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Avatar from "@/components/ui/Avatar";
import PhotoBanner from "@/components/ui/PhotoBanner";
import ProgressRing from "@/components/ui/ProgressRing";
import { useT } from "@/lib/i18n/client";
import { profileSteps } from "@/lib/profile";
import { useAppSelector } from "@/store";

const tabs = [
  { name: "Details", href: "/profile/details", icon: UserIcon },
  { name: "Skills", href: "/profile/skills", icon: LightBulbIcon },
  { name: "Experience", href: "/profile/experience", icon: FolderIcon },
  { name: "Interests", href: "/profile/career-interests", icon: HeartIcon },
  { name: "My CV", href: "/profile/cv", icon: IdentificationIcon },
];

interface Props {
  title: string;
  text: string;
  photo: StaticImageData;
  focus?: string;
  /** Beside the form: tips, or what the profile brings */
  aside?: ReactNode;
  children: ReactNode;
}

/** The frame of the pages where users write about themselves. */
const ProfileSection = ({
  title,
  text,
  photo,
  focus,
  aside,
  children,
}: Props) => {
  const t = useT();
  const pathname = usePathname();
  const user = useAppSelector((state) => state.auth.user);
  if (!user) return null;
  const steps = profileSteps(user);
  const done = steps.filter((step) => step.done).length;

  return (
    <>
      <PhotoBanner
        title={title}
        text={text}
        photo={photo}
        focus={focus}
        start={
          <ProgressRing
            value={done}
            max={steps.length}
            label={t("{done} of {steps} parts of your profile are complete", {
              done,
              steps: steps.length,
            })}
            className="size-24 sm:size-28"
            track="stroke-white/25"
            fill="stroke-sun"
          >
            <Avatar
              name={user.fullName}
              className="size-17 rounded-full text-2xl sm:size-20"
            />
          </ProgressRing>
        }
      />

      <nav
        aria-label={t("My profile")}
        className="panel relative mx-auto -mt-1 w-[calc(100%-1.5rem)] overflow-x-auto rounded-t-none rounded-b-3xl border-t-0 p-2 [scrollbar-width:none] print:hidden"
      >
        <ul className="flex gap-1">
          {tabs.map(({ name, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl px-3.5 font-bold whitespace-nowrap transition-colors ${
                    active
                      ? "bg-brand text-white"
                      : "text-muted hover:bg-brand-soft hover:text-brand"
                  }`}
                >
                  <Icon className="size-5" aria-hidden />
                  {t(name)}
                  {steps.some((step) => step.href === href && step.done) && (
                    <CheckCircleIcon
                      aria-label={t("Done")}
                      className={`size-5 ${active ? "text-sun" : "text-leaf-bright"}`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {aside ? (
        <div className="mt-7 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
          {children}
          <aside className="xl:sticky xl:top-16">{aside}</aside>
        </div>
      ) : (
        <div className="mt-7">{children}</div>
      )}
    </>
  );
};

export default ProfileSection;
