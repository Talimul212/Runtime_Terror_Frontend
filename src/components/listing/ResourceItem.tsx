"use client";

import { ClockIcon } from "@heroicons/react/16/solid";
import { PlayIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import SkillChips from "@/components/ui/SkillChips";
import { formatLength } from "@/lib/format";
import { useT } from "@/lib/i18n/client";
import { translateReason } from "@/lib/i18n/translate";
import { courseCover, fieldLook, youtubeId } from "@/lib/look";
import type { Resource } from "@/lib/types";

interface Props {
  resource: Resource;
  matchedSkills?: string[];
  reasons?: string[];
}

const badge = "rounded-lg px-2.5 py-1 text-sm font-bold";

const ResourceItem = ({ resource, matchedSkills, reasons }: Props) => {
  const t = useT();
  const cover = courseCover(resource);
  const { icon: Icon, tone } = fieldLook(resource.category);

  return (
    <article className="panel group relative flex flex-col overflow-hidden rounded-3xl transition duration-200 hover:-translate-y-1 hover:border-brand hover:shadow-lift">
      <div
        className={`relative grid aspect-video place-items-center overflow-hidden ${tone}`}
      >
        {cover ? (
          <>
            <img
              src={cover}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {youtubeId(resource.url) && (
              <span className="relative grid size-14 place-items-center rounded-full bg-white text-brand opacity-90 shadow-lift transition group-hover:scale-110 group-hover:bg-sun group-hover:text-night group-hover:opacity-100">
                <PlayIcon className="size-7 translate-x-0.5" aria-hidden />
              </span>
            )}
          </>
        ) : (
          <>
            {/* The name of the platform as a cover: there is no free picture */}
            <Icon
              className="absolute -right-6 -bottom-8 size-44 opacity-15 transition-transform duration-300 group-hover:scale-110"
              aria-hidden
            />
            <span className="px-6 text-center font-display text-2xl leading-tight font-extrabold">
              {resource.platform}
            </span>
          </>
        )}
        <span className="absolute top-3 left-3 flex gap-1.5">
          <span
            className={`${badge} text-white ${resource.cost === "Free" ? "bg-leaf" : "bg-night"}`}
          >
            {t(resource.cost)}
          </span>
          {resource.language === "Bangla" && (
            <span className={`${badge} bg-sun text-night`}>বাংলা</span>
          )}
        </span>
        {resource.minutes && (
          <span
            className={`${badge} absolute right-3 bottom-3 flex items-center gap-1 bg-night/85 text-white`}
          >
            <ClockIcon className="size-4" aria-hidden />
            {formatLength(resource.minutes, t)}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-bold text-brand">
          {resource.author ?? resource.platform} · {t(resource.type)}
        </p>
        <h3 className="mt-1 mb-3 text-lg leading-snug wrap-anywhere group-hover:text-brand">
          <Link
            href={`/resource/${resource._id}`}
            className="after:absolute after:inset-0"
          >
            {resource.title}
          </Link>
        </h3>
        <SkillChips skills={resource.relatedSkills} matched={matchedSkills} />
        {reasons && (
          <p className="mt-auto pt-4 text-sm font-bold text-leaf">
            {reasons.map((reason) => translateReason(t, reason)).join(" · ")}
          </p>
        )}
      </div>
    </article>
  );
};

export default ResourceItem;
