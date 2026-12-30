import { XMarkIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import { getT } from "@/lib/i18n/server";

interface Props {
  path: string;
  filters: Record<string, string>;
}

/** The filters in use. A click takes one away. */
const ActiveFilters = async ({ path, filters }: Props) => {
  const t = await getT();
  const entries = Object.entries(filters);
  if (entries.length === 0) return null;

  return (
    <ul className="mb-5 flex flex-wrap gap-2" aria-label={t("Filters in use")}>
      {entries.map(([name, value]) => {
        const rest = new URLSearchParams(filters);
        rest.delete(name);
        return (
          <li key={name}>
            <Link
              href={rest.size ? `${path}?${rest}` : path}
              aria-label={t("Remove the filter {name}", { name: t(value) })}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-brand-soft px-3 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
            >
              {t(value)}
              <XMarkIcon className="size-4" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default ActiveFilters;
