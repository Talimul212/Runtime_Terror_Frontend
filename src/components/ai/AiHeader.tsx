import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

interface Props {
  title: string;
  text: string;
  photo: StaticImageData;
  /** What the user gets */
  points: string[];
  /** The form of the tool */
  children: ReactNode;
}

/** Top of every AI page: what the tool does, and its form. */
const AiHeader = ({ title, text, photo, points, children }: Props) => (
  <header className="relative isolate overflow-hidden rounded-3xl bg-brand-deep text-white print:hidden">
    <Image
      src={photo}
      alt=""
      fill
      sizes="(min-width: 1024px) 1100px, 100vw"
      className="-z-20 animate-settle object-cover"
      preload
    />
    <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep/95 via-brand-deep/85 to-brand/60" />
    <div className="grid gap-8 p-6 sm:p-9 xl:grid-cols-[1fr_1.35fr]">
      <div>
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-md text-lg text-white/90">{text}</p>
        <ul className="mt-7 space-y-3.5">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-3 font-bold">
              <CheckCircleIcon
                className="size-7 shrink-0 text-sun"
                aria-hidden
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className="h-fit rounded-3xl bg-surface p-5 text-ink shadow-lift sm:p-6">
        {children}
      </div>
    </div>
  </header>
);

export default AiHeader;
