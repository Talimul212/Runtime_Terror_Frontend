import type { ReactNode } from "react";

/** A message in place of a list: nothing found, or an error. */
const Notice = ({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) => (
  <div className="panel p-8 text-center">
    <p className="font-semibold">{title}</p>
    {children && <div className="mt-2 text-muted">{children}</div>}
  </div>
);

export default Notice;
