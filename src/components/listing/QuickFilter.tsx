import Link from "next/link";
import { getT } from "@/lib/i18n/server";

interface Props {
  path: string;
  /** The filter that the buttons set, such as jobType */
  name: string;
  options: string[];
  /** All filters in use. The other ones stay. */
  filters: Record<string, string>;
}

/** Large buttons for the most used filter, in the header of a list. */
const QuickFilter = async ({ path, name, options, filters }: Props) => {
  const t = await getT();
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {["", ...options].map((option) => {
        const query = new URLSearchParams(filters);
        if (option) query.set(name, option);
        else query.delete(name);
        const active = (filters[name] ?? "") === option;
        return (
          <li key={option}>
            <Link
              href={query.size ? `${path}?${query}` : path}
              aria-current={active ? "true" : undefined}
              className={`inline-flex min-h-11 items-center rounded-xl border-2 px-4 font-bold transition-colors ${
                active
                  ? "border-sun bg-sun text-night"
                  : "border-white/50 bg-brand-deep/40 hover:bg-white hover:text-brand"
              }`}
            >
              {t(option || "All")}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default QuickFilter;
