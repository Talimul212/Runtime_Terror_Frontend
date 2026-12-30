import { ArrowRightIcon, ClockIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import { guidePhotos, readingMinutes, type Guide } from "@/lib/guides";

interface Props {
  guide: Guide;
  /** The first one on the page: photo and text side by side */
  large?: boolean;
  className?: string;
}

const GuideItem = async ({ guide, large = false, className = "" }: Props) => {
  const t = await getT();
  return (
    <article
      className={`panel group relative flex flex-col overflow-hidden rounded-3xl transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lift ${large ? "md:col-span-full md:flex-row" : ""} ${className}`}
    >
      <div
        className={`relative aspect-16/10 overflow-hidden ${large ? "md:aspect-auto md:min-h-96 md:w-3/5" : ""}`}
      >
        <Image
          src={guidePhotos[guide.slug]!}
          alt=""
          fill
          sizes={`(min-width: 768px) ${large ? 780 : 400}px, 100vw`}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg bg-night/85 px-2.5 py-1 text-sm font-bold text-white">
          <ClockIcon className="size-4" aria-hidden />
          {t("{count} min read", { count: readingMinutes(guide) })}
        </span>
      </div>
      <div
        className={`flex flex-1 flex-col p-6 ${large ? "md:justify-center md:p-10" : ""}`}
      >
        <h3
          className={`font-display leading-snug font-extrabold group-hover:text-brand ${large ? "text-2xl md:text-4xl md:leading-tight" : "text-xl"}`}
        >
          <Link
            href={`/blog/${guide.slug}`}
            className="after:absolute after:inset-0"
          >
            {guide.title}
          </Link>
        </h3>
        <p
          className={`mt-2 mb-4 text-muted ${large ? "md:mt-4 md:mb-6 md:text-lg" : ""}`}
        >
          {guide.summary}
        </p>
        <span
          className={`flex items-center gap-1 font-bold text-brand ${large ? "" : "mt-auto"}`}
        >
          {t("Read the guide")}
          <ArrowRightIcon
            className="size-5 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </span>
      </div>
    </article>
  );
};

export default GuideItem;
