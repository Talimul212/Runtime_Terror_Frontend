"use client";

import { useT } from "@/lib/i18n/client";
import {
  CheckIcon,
  FlagIcon,
  MapPinIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/solid";
import type { ReactNode } from "react";
import { stopWeeks } from "@/lib/format";
import type { Roadmap } from "@/lib/types";

/** A stop (its index), the sign "start applying", or the end of the road. */
export type RoutePlace = number | "apply" | "finish";

/** The first stop that is not finished, or the end. */
export const currentPlace = ({ stops, done }: Roadmap): RoutePlace => {
  const index = stops.findIndex((_, item) => !done.includes(item));
  return index === -1 ? "finish" : index;
};

interface Point {
  x: number;
  y: number;
}
interface Props {
  roadmap: Roadmap;
  selected?: RoutePlace;
  onSelect: (place: RoutePlace) => void;
}

/** A soft curve between two points, in the direction of the road. */
const curve = (a: Point, b: Point, wide: boolean) => {
  if (wide) {
    const x = (a.x + b.x) / 2;
    return `M${a.x} ${a.y} C${x} ${a.y} ${x} ${b.y} ${b.x} ${b.y}`;
  }
  const y = (a.y + b.y) / 2;
  return `M${a.x} ${a.y} C${a.x} ${y} ${b.x} ${y} ${b.x} ${b.y}`;
};

const Road = ({
  roadmap,
  selected,
  onSelect,
  wide,
}: Props & { wide: boolean }) => {
  const t = useT();
  const { stops, done, applyAfter } = roadmap;
  const current = currentPlace(roadmap);
  const count = stops.length + 2; // the start and the end are places too

  // Wide: from left to right, up and down. Phone: from top to bottom, left and right.
  const points: Point[] = Array.from({ length: count }, (_, index) => {
    const along = ((index + 0.5) / count) * 100;
    const across = index % 2 === 0;
    return wide
      ? { x: along, y: across ? 62 : 38 }
      : { x: across ? 11 : 27, y: along };
  });
  const pieces = points.slice(1).map((point, index) => ({
    path: curve(points[index]!, point, wide),
    // Green as far as the user has come
    done: index === 0 || done.includes(index - 1),
  }));

  const places: {
    place?: RoutePlace;
    title: string;
    note?: string;
    look: string;
    icon: ReactNode;
  }[] = [
    {
      title: t("Start"),
      note: t("Your skills today"),
      look: "bg-leaf-bright text-night",
      icon: <MapPinIcon className="size-6" aria-hidden />,
    },
    ...stops.map((stop, index) => {
      const finished = done.includes(index);
      return {
        place: index,
        title: stop.title,
        note: index === current ? t("You are here") : stopWeeks(stop, t),
        look: finished
          ? "bg-leaf-bright text-night"
          : index === current
            ? "bg-sun text-night"
            : "bg-white text-night",
        icon: finished ? (
          <CheckIcon className="size-6" aria-label={t("Finished")} />
        ) : (
          index + 1
        ),
      };
    }),
    {
      place: "finish",
      title: roadmap.targetRole,
      note: current === "finish" ? t("You made it") : t("Your goal"),
      look: "bg-coral text-white",
      icon: <FlagIcon className="size-6" aria-hidden />,
    },
  ];
  const beforeSign = points[applyAfter + 1]!;
  const afterSign = points[applyAfter + 2]!;

  return (
    <div
      className={`relative ${wide ? "h-80 max-md:hidden" : "md:hidden"}`}
      style={wide ? undefined : { height: `${count * 5.5}rem` }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
        className="absolute inset-0 size-full overflow-visible"
      >
        {[
          { width: 30, color: () => "stroke-white/90" },
          {
            width: 23,
            color: (finished: boolean) =>
              finished ? "stroke-leaf" : "stroke-night",
          },
        ].map(({ width, color }) =>
          pieces.map((piece, index) => (
            <path
              key={`${width}-${index}`}
              d={piece.path}
              fill="none"
              strokeWidth={width}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className={`transition-colors duration-700 ${color(piece.done)}`}
            />
          )),
        )}
        {pieces.map((piece, index) => (
          <path
            key={index}
            d={piece.path}
            fill="none"
            strokeWidth="2.5"
            strokeDasharray="10 12"
            vectorEffect="non-scaling-stroke"
            className="stroke-white/90"
          />
        ))}
      </svg>

      <ol>
        {places.map(({ place, title, note, look, icon }, index) => {
          const { x, y } = points[index]!;
          const active = place !== undefined && place === selected;
          const isCurrent = place !== undefined && place === current;
          const above = y < 50;
          const label = (
            <span
              className={`block rounded-xl px-3 py-1.5 transition-colors ${
                active ? "bg-white text-ink" : "group-hover:bg-white/15"
              }`}
            >
              <span className="line-clamp-2 leading-tight font-bold">
                {title}
              </span>
              <span
                className={`text-sm ${
                  active
                    ? "text-muted"
                    : isCurrent
                      ? "font-bold text-sun"
                      : "text-white/80"
                }`}
              >
                {note}
              </span>
            </span>
          );
          const pin = (
            <span
              className={`relative grid size-13 place-items-center rounded-full border-4 font-display text-xl font-extrabold shadow-lift transition-transform group-hover:scale-110 ${look} ${
                active
                  ? "scale-110 border-brand ring-4 ring-white"
                  : "border-white"
              }`}
            >
              {isCurrent && (
                <span
                  aria-hidden
                  className="absolute -inset-1 -z-10 animate-ping rounded-full bg-sun/60 [animation-duration:2s]"
                />
              )}
              {icon}
            </span>
          );
          // The name stands above a high pin, below a low pin, or beside it on a phone.
          const style = { left: `${x}%`, top: `${y}%` };
          const layout = wide
            ? `absolute z-10 flex w-44 -translate-x-1/2 flex-col items-center gap-2 text-center ${
                above
                  ? "-translate-y-[calc(100%-1.625rem)] flex-col-reverse"
                  : "-translate-y-6.5"
              }`
            : "absolute right-0 z-10 flex -translate-y-1/2 -ml-6.5 items-center text-left";
          const content = wide ? (
            <>
              {pin}
              {label}
            </>
          ) : (
            <>
              {pin}
              <span
                className="absolute"
                style={{ left: `calc(${42 - x}vw)`, right: 0 }}
              >
                {label}
              </span>
            </>
          );

          return (
            <li key={index}>
              {place === undefined ? (
                <span className={layout} style={style}>
                  {content}
                </span>
              ) : (
                <button
                  onClick={() => onSelect(place)}
                  aria-pressed={active}
                  className={`group ${layout}`}
                  style={style}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
        <li>
          <button
            onClick={() => onSelect("apply")}
            aria-pressed={selected === "apply"}
            aria-label={t("Start applying here")}
            style={{
              left: `${(beforeSign.x + afterSign.x) / 2}%`,
              top: `${(beforeSign.y + afterSign.y) / 2}%`,
            }}
            className={`absolute z-20 flex min-h-9 -translate-1/2 items-center gap-1.5 rounded-lg border-2 px-2.5 text-sm font-extrabold shadow-lift transition-transform hover:scale-110 ${
              selected === "apply"
                ? "border-white bg-white text-brand"
                : "border-night bg-sun text-night"
            }`}
          >
            <PaperAirplaneIcon className="size-4" aria-hidden />
            {t("Apply")}
          </button>
        </li>
      </ol>
    </div>
  );
};

/** The whole route on one picture. Each place can be clicked. */
const RouteMap = (props: Props) => (
  <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-brand-deep to-brand px-3 py-6 text-white md:px-6 md:py-10">
    <svg
      viewBox="0 0 1000 200"
      preserveAspectRatio="none"
      aria-hidden
      className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full"
    >
      <path
        d="M0 90 Q170 0 360 80 T720 60 T1000 90 V200 H0Z"
        fill="#fff"
        opacity=".07"
      />
      <path
        d="M0 150 Q220 60 480 140 T1000 120 V200 H0Z"
        fill="#fff"
        opacity=".07"
      />
    </svg>
    <Road {...props} wide />
    <Road {...props} wide={false} />
  </div>
);

export default RouteMap;
