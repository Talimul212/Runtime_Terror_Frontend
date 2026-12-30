import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

interface Props {
  title: string;
  text?: string;
  photo: StaticImageData;
  /** Which part of the photo must stay visible, such as "50% 20%" */
  focus?: string;
  /** In front of the title, such as a picture of the user */
  start?: ReactNode;
  children?: ReactNode;
}

/** Top of a private page. The public pages have the wider PageHeader. */
const PhotoBanner = ({ title, text, photo, focus, start, children }: Props) => (
  <header className="relative isolate overflow-hidden rounded-3xl bg-brand-deep text-white print:hidden">
    <Image
      src={photo}
      alt=""
      fill
      sizes="(min-width: 1024px) 1100px, 100vw"
      style={{ objectPosition: focus }}
      className="-z-20 animate-settle object-cover"
      preload
    />
    <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep via-brand-deep/85 to-brand/30 max-md:to-brand-deep/75" />
    <div className="flex flex-wrap items-center gap-x-6 gap-y-5 p-6 sm:p-9">
      {start}
      <div className="min-w-0 flex-1 basis-64">
        <h1 className="animate-rise text-3xl sm:text-5xl">{title}</h1>
        {text && <p className="mt-2 max-w-xl text-lg text-white/90">{text}</p>}
      </div>
      {children}
    </div>
  </header>
);

export default PhotoBanner;
