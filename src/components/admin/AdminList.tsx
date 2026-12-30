"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import type { ReactNode } from "react";
import Notice from "@/components/ui/Notice";
import type { useAdminList } from "@/hooks/useAdminList";
import { useT } from "@/lib/i18n/client";

interface Props<T> {
  list: ReturnType<typeof useAdminList<T>>;
  searchLabel: string;
  /** [value for the backend, name on the button] */
  filters: [string, string][];
  /** Shown when there is nothing */
  empty?: string;
  children: (item: T) => ReactNode;
}

/** Search, filter buttons, rows and pages. Shared by jobs, courses and users. */
const AdminList = <T extends { _id: string }>({
  list,
  searchLabel,
  filters,
  empty,
  children,
}: Props<T>) => {
  const t = useT();
  const { data, error, page, pages } = list;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={t("Filter")}
          className="flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1"
        >
          {filters.map(([value, name]) => (
            <button
              key={value}
              onClick={() => list.setFilter(value)}
              aria-pressed={list.filter === value}
              className="min-h-10 rounded-xl px-4 font-bold text-muted transition-colors hover:text-brand aria-pressed:bg-night aria-pressed:text-white"
            >
              {t(name)}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const text = new FormData(e.currentTarget).get("search");
            list.setSearch(String(text).trim());
          }}
          className="relative w-full sm:w-72"
        >
          <MagnifyingGlassIcon
            className="absolute top-3.5 left-3.5 size-5 text-brand"
            aria-hidden
          />
          <input
            type="search"
            name="search"
            aria-label={searchLabel}
            placeholder={searchLabel}
            maxLength={150}
            // Empty again: show everything without pressing Enter.
            onChange={(e) => !e.target.value && list.setSearch("")}
            className="field pl-11"
          />
        </form>
      </div>

      {error ? (
        <Notice title={t("Could not load the list")}>
          <p>{t(error)}</p>
          <button onClick={list.reload} className="btn btn-quiet mt-4">
            {t("Try again")}
          </button>
        </Notice>
      ) : !data ? (
        <div
          role="status"
          aria-label={t("Loading...")}
          className="h-96 animate-pulse rounded-3xl bg-line/60"
        />
      ) : data.items.length === 0 ? (
        <Notice title={empty ?? t("Nothing found")} />
      ) : (
        <>
          <p className="mb-2 text-sm font-medium text-muted">
            {t("{count} found", { count: data.total })}
          </p>
          <ul className="panel divide-y divide-line rounded-3xl">
            {data.items.map((item) => (
              <li
                key={item._id}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:px-6"
              >
                {children(item)}
              </li>
            ))}
          </ul>
          {pages > 1 && (
            <nav
              aria-label={t("Pages")}
              className="mt-6 flex items-center justify-center gap-4"
            >
              <button
                onClick={() => list.setPage(page - 1)}
                disabled={page === 1}
                className="btn btn-quiet"
              >
                {t("Previous")}
              </button>
              <span className="font-bold">
                {t("Page {page} of {pages}", { page, pages })}
              </span>
              <button
                onClick={() => list.setPage(page + 1)}
                disabled={page === pages}
                className="btn btn-quiet"
              >
                {t("Next")}
              </button>
            </nav>
          )}
        </>
      )}
    </>
  );
};

export default AdminList;
