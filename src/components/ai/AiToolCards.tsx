"use client";

import {
  ArrowRightIcon,
  CheckIcon,
  FlagIcon,
  MapPinIcon,
} from "@heroicons/react/20/solid";
import Link from "next/link";
import type { ReactNode } from "react";
import { useT } from "@/lib/i18n/client";

/** Small drawings that show what a tool gives back. */
const RoadmapPicture = () => (
  <div className="relative h-full">
    <svg
      viewBox="0 0 240 110"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
    >
      <path
        d="M10 92 C70 92 60 30 120 48 S180 20 228 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="2 13"
        className="text-sun"
      />
    </svg>
    <span className="absolute bottom-1 left-0 grid size-9 place-items-center rounded-full bg-leaf-bright text-night">
      <CheckIcon className="size-5" />
    </span>
    <span className="absolute top-[32%] left-[44%] grid size-9 place-items-center rounded-full bg-white text-brand">
      <MapPinIcon className="size-5" />
    </span>
    <span className="absolute top-0 right-0 grid size-11 place-items-center rounded-full bg-sun text-night transition-transform duration-300 group-hover:scale-115">
      <FlagIcon className="size-6" />
    </span>
  </div>
);

const GapPicture = () => (
  <div className="flex h-full flex-col justify-center gap-3">
    {[
      ["w-full", "bg-leaf-bright"],
      ["w-4/5", "bg-leaf-bright"],
      ["w-2/5 group-hover:w-3/5", "bg-sun"],
    ].map(([width, tone]) => (
      <span key={width} className="h-4 rounded-full bg-night/10">
        <span
          className={`block h-full rounded-full transition-[width] duration-500 ${width} ${tone}`}
        />
      </span>
    ))}
  </div>
);

const CvPicture = () => (
  <div className="relative mx-auto h-full w-32 rounded-t-xl bg-white p-4 shadow-card transition-transform duration-300 group-hover:-translate-y-1.5">
    <span className="block h-3 w-3/5 rounded bg-brand" />
    {["w-full", "w-5/6", "w-full", "w-2/3"].map((width, index) => (
      <span
        key={index}
        className={`mt-2.5 block h-2 rounded bg-line ${width}`}
      />
    ))}
    <span className="absolute -right-4 bottom-3 grid size-11 place-items-center rounded-full bg-leaf text-white shadow-card">
      <CheckIcon className="size-6" />
    </span>
  </div>
);

interface Tool {
  title: string;
  text: string;
  href: string;
  look: string;
  picture: ReactNode;
}

const tools: Tool[] = [
  {
    title: "Roadmap",
    text: "Weekly stops, projects and courses on the way to one job.",
    href: "/profile/roadmap",
    look: "bg-night text-white",
    picture: <RoadmapPicture />,
  },
  {
    title: "Skill gap",
    text: "Compare yourself with a job and see what to learn first.",
    href: "/profile/skill-gap",
    look: "bg-sun-soft text-night",
    picture: <GapPicture />,
  },
  {
    title: "CV check",
    text: "What is good in your CV, and how to write the rest better.",
    href: "/profile/cv-analysis",
    look: "bg-leaf-soft text-night",
    picture: <CvPicture />,
  },
];

/** The AI tools as cards. `except` leaves out the page that is open. */
const AiToolCards = ({ except }: { except?: string }) => {
  const t = useT();
  const shown = tools.filter(({ href }) => href !== except);
  return (
    <ul
      className={`grid gap-5 ${shown.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
    >
      {shown.map(({ title, text, href, look, picture }) => (
        <li
          key={href}
          className={`group relative flex flex-col overflow-hidden rounded-3xl p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lift sm:p-7 ${look}`}
        >
          <div aria-hidden className="h-28">
            {picture}
          </div>
          <h3 className="mt-6 font-display text-2xl font-extrabold">
            <Link href={href} className="after:absolute after:inset-0">
              {t(title)}
            </Link>
          </h3>
          <p className="mt-1.5 mb-5 opacity-85">{t(text)}</p>
          <span className="mt-auto flex items-center gap-1.5 font-bold">
            {t("Try it")}
            <ArrowRightIcon
              className="size-5 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </li>
      ))}
    </ul>
  );
};

export default AiToolCards;
