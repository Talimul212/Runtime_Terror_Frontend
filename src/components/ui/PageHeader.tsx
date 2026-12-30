import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

interface Props {
  title: string;
  text?: string;
  photo: StaticImageData;
  /** Which part of the photo must stay visible, such as "50% 20%" */
  focus?: string;
  /** Leaves room for a panel that reaches up into the photo */
  overlap?: boolean;
  children?: ReactNode;
}

/** Top of a public page: a photo that runs into the brand colour, with the arms of the logo. */
const PageHeader = ({
  title,
  text,
  photo,
  focus,
  overlap = false,
  children,
}: Props) => (
  <header className="relative isolate overflow-hidden bg-brand-deep text-white">
    <Image
      src={photo}
      alt=""
      fill
      sizes="100vw"
      style={{ objectPosition: focus }}
      className="-z-20 animate-settle object-cover"
      preload
    />
    <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand-deep via-brand-deep/85 to-brand-deep/15 max-md:via-brand-deep/90 max-md:to-brand-deep/70" />
    <div
      aria-hidden
      className="absolute right-0 bottom-0 -z-10 flex max-lg:hidden"
    >
      <span className="size-28 self-end rounded-tl-full bg-sun" />
      <span className="size-44 rounded-tl-full bg-leaf-bright" />
    </div>
    <div
      className={`wrap pt-14 sm:pt-20 ${overlap ? "pb-28 sm:pb-32" : "pb-14 sm:pb-20"}`}
    >
      <h1 className="max-w-2xl animate-rise text-4xl sm:text-6xl">{title}</h1>
      {text && (
        <p className="mt-4 max-w-xl animate-rise text-lg text-white/90 [animation-delay:100ms]">
          {text}
        </p>
      )}
      {children}
    </div>
  </header>
);

export default PageHeader;
