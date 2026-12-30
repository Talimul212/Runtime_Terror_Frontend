import { CheckIcon } from "@heroicons/react/20/solid";
import type { ReactNode } from "react";

/** Short advice beside a form. */
const TipCard = ({
  title,
  tips,
  children,
}: {
  title: string;
  tips: string[];
  children?: ReactNode;
}) => (
  <section className="rounded-3xl bg-night p-6 text-white">
    <h2 className="text-2xl">{title}</h2>
    <ul className="mt-5 space-y-4">
      {tips.map((tip) => (
        <li key={tip} className="flex gap-3 leading-snug">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sun text-night">
            <CheckIcon className="size-4" aria-hidden />
          </span>
          {tip}
        </li>
      ))}
    </ul>
    {children}
  </section>
);

export default TipCard;
