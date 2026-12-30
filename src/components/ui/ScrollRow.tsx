"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useT } from "@/lib/i18n/client";

/** A mouse must move this far before it counts as dragging, not as a click. */
const DRAG_START = 6;

/**
 * A row that is wider than the page. Arrows and soft edges show that there is more,
 * so it needs no scrollbar. It can be swiped, dragged and reached with the keyboard.
 */
const ScrollRow = ({ children }: { children: ReactNode }) => {
  const t = useT();
  const row = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const [more, setMore] = useState({ left: false, right: false });

  const measure = () => {
    const box = row.current;
    if (!box) return;
    const left = box.scrollLeft > 4;
    const right = box.scrollLeft + box.clientWidth < box.scrollWidth - 4;
    setMore((old) =>
      old.left === left && old.right === right ? old : { left, right },
    );
  };

  useEffect(() => {
    const box = row.current;
    if (!box) return;
    // The chosen tile may be outside the visible part.
    const chosen = box.querySelector<HTMLElement>("[aria-current]");
    if (chosen) {
      const tile = chosen.getBoundingClientRect();
      const view = box.getBoundingClientRect();
      box.scrollLeft += tile.left - view.left - (view.width - tile.width) / 2;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [children]);

  const slide = (direction: 1 | -1) =>
    row.current?.scrollBy({
      left: direction * row.current.clientWidth * 0.7,
      behavior: "smooth",
    });

  const handleMove = (e: PointerEvent) => {
    if (!drag.current || !row.current) return;
    const distance = e.clientX - drag.current.x;
    if (Math.abs(distance) > DRAG_START) drag.current.moved = true;
    if (drag.current.moved)
      row.current.scrollLeft = drag.current.from - distance;
  };

  const arrow =
    "absolute top-1/2 z-10 grid size-12 -translate-y-1/2 animate-pop place-items-center rounded-full bg-sun text-night shadow-lift transition hover:scale-110 hover:bg-night hover:text-white max-sm:hidden";

  return (
    <div className="relative">
      <div className="panel overflow-hidden rounded-3xl shadow-lift">
        <ul
          ref={row}
          onScroll={measure}
          // Fingers scroll by themselves. This is only for the mouse.
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            drag.current = {
              x: e.clientX,
              from: e.currentTarget.scrollLeft,
              moved: false,
            };
          }}
          onPointerMove={handleMove}
          onPointerLeave={() => (drag.current = null)}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            // The end of dragging is not a click on a tile.
            if (drag.current?.moved) {
              e.preventDefault();
              e.stopPropagation();
            }
            drag.current = null;
          }}
          style={{
            maskImage: `linear-gradient(to right, ${more.left ? "transparent" : "black"}, black 5rem, black calc(100% - 5rem), ${more.right ? "transparent" : "black"})`,
          }}
          className="flex gap-2 overflow-x-auto p-3 select-none [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
        >
          {children}
        </ul>
      </div>
      {more.left && (
        <button
          onClick={() => slide(-1)}
          aria-label={t("Show the ones before")}
          className={`${arrow} -left-3 xl:-left-5`}
        >
          <ChevronLeftIcon className="size-6" />
        </button>
      )}
      {more.right && (
        <button
          onClick={() => slide(1)}
          aria-label={t("Show more")}
          className={`${arrow} -right-3 xl:-right-5`}
        >
          <ChevronRightIcon className="size-6" />
        </button>
      )}
    </div>
  );
};

export default ScrollRow;
