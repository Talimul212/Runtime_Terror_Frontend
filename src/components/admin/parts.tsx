import type { ComponentProps, ReactNode } from "react";

export const AdminHeader = ({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) => (
  <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 className="text-3xl sm:text-4xl">{title}</h1>
      <p className="mt-1.5 max-w-2xl text-muted">{text}</p>
    </div>
    {children}
  </header>
);

/** Small button in a row of a list. */
export const RowButton = ({
  danger = false,
  ...props
}: ComponentProps<"button"> & { danger?: boolean }) => (
  <button
    className={`min-h-10 rounded-xl px-3 text-sm font-bold transition-colors ${
      danger
        ? "text-danger hover:bg-coral-soft"
        : "text-brand hover:bg-brand-soft"
    }`}
    {...props}
  />
);

const tones = {
  blue: "bg-brand-soft text-brand-strong",
  green: "bg-leaf-soft text-leaf",
  yellow: "bg-sun-soft text-[#7a4f00]",
  red: "bg-coral-soft text-coral",
  grey: "bg-line/70 text-ink",
};

export const Badge = ({
  tone,
  children,
}: {
  tone: keyof typeof tones;
  children: ReactNode;
}) => (
  <span
    className={`inline-block rounded-lg px-2 py-0.5 text-sm font-bold whitespace-nowrap ${tones[tone]}`}
  >
    {children}
  </span>
);

/** Says what just happened. */
export const Done = ({ text }: { text: string }) => (
  <p
    role="status"
    className={
      text ? "mb-5 rounded-2xl bg-leaf-soft px-4 py-3 font-bold text-leaf" : ""
    }
  >
    {text}
  </p>
);
