"use client";

import { PlayIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { useT } from "@/lib/i18n/client";

interface Props {
  title: string;
  cover: string | null;
  video?: string;
  playlist?: string;
}

/** YouTube loads only after a click, so the page stays fast and private. */
const VideoPlayer = ({ title, cover, video, playlist }: Props) => {
  const t = useT();
  const [playing, setPlaying] = useState(false);
  const address = video
    ? `${video}?autoplay=1`
    : `videoseries?list=${playlist}&autoplay=1`;

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${address}`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        // Without an address of this site, YouTube refuses to play.
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 size-full"
      />
    );
  }
  return (
    <button
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 grid size-full place-items-center"
    >
      {cover && (
        <img
          src={cover}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <span className="relative flex items-center gap-3 rounded-full bg-sun py-3 pr-7 pl-5 text-lg font-extrabold text-night shadow-lift transition-transform group-hover:scale-105">
        <PlayIcon className="size-8" aria-hidden />
        {t("Watch here")}
      </span>
    </button>
  );
};

export default VideoPlayer;
