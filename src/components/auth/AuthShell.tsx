"use client";

import { useT } from "@/lib/i18n/client";
import Image from "next/image";
import type { ReactNode } from "react";
import student from "@/assets/photos/student.jpg";
import LangSwitch from "@/components/layout/LangSwitch";
import Logo from "@/components/layout/Logo";

interface Props {
  title: string;
  text: string;
  children: ReactNode;
}

const AuthShell = ({ title, text, children }: Props) => {
  const t = useT();
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden flex-col justify-end overflow-hidden bg-brand-deep p-12 text-white lg:flex">
        <Image
          src={student}
          alt=""
          fill
          sizes="50vw"
          className="object-cover object-[50%_10%]"
          preload
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-deep via-brand-deep/60 to-transparent" />
        <p className="relative max-w-md font-display text-5xl leading-[1.05] font-extrabold tracking-tight">
          {t("Start with the skills you already have.")}
        </p>
        <p className="relative mt-4 max-w-md text-lg text-white/90">
          {t("Add them to your profile and see which jobs ask for them.")}
        </p>
      </aside>
      <main className="flex flex-col bg-surface px-4 py-8 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          <LangSwitch className="min-h-11 rounded-xl px-3 hover:text-brand" />
        </div>
        <div className="mx-auto my-auto w-full max-w-md py-10">
          <h1 className="text-3xl">{title}</h1>
          <p className="mt-2 mb-8 text-muted">{text}</p>
          {children}
        </div>
      </main>
    </div>
  );
};

export default AuthShell;
