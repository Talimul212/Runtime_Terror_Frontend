import type { ReactNode } from "react";

/** Title of a part of a public page, with a link or button on the right. */
const SectionHead = ({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children?: ReactNode;
}) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {text && <p className="mt-2 max-w-2xl text-lg text-muted">{text}</p>}
    </div>
    {children}
  </div>
);

export default SectionHead;
