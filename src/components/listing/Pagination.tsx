"use client";

import { useT } from "@/lib/i18n/client";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/20/solid";
import Link from "next/link";

interface Props {
  path: string;
  filters: Record<string, string>;
  page: number;
  pages: number;
}

const Pagination = ({ path, filters, page, pages }: Props) => {
  const t = useT();
  if (pages <= 1) return null;
  const href = (target: number) => {
    const query = new URLSearchParams(filters);
    if (target > 1) query.set("page", String(target));
    return query.size ? `${path}?${query}` : path;
  };

  return (
    <nav
      aria-label={t("Pages")}
      className="mt-8 flex items-center justify-center gap-4"
    >
      {page > 1 && (
        <Link href={href(page - 1)} className="btn btn-quiet">
          <ArrowLeftIcon className="size-5" aria-hidden />
          {t("Previous")}
        </Link>
      )}
      <span className="font-bold">
        {t("Page {page} of {pages}", { page, pages })}
      </span>
      {page < pages && (
        <Link href={href(page + 1)} className="btn btn-primary">
          {t("Next")}
          <ArrowRightIcon className="size-5" aria-hidden />
        </Link>
      )}
    </nav>
  );
};

export default Pagination;
