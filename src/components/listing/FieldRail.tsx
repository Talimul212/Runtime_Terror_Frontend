import { Squares2X2Icon } from "@heroicons/react/24/solid";
import Link from "next/link";
import ScrollRow from "@/components/ui/ScrollRow";
import { getT } from "@/lib/i18n/server";
import { fieldLook } from "@/lib/look";
import type { Count } from "@/lib/types";

interface Props {
  path: string;
  filters: Record<string, string>;
  fields: Count[];
}

/** The career fields as tiles. They reach up into the photo of the page. */
const FieldRail = async ({ path, filters, fields }: Props) => {
  const t = await getT();
  const { category = "", ...others } = filters;
  const all = fields.reduce((sum, { count }) => sum + count, 0);

  return (
    <nav aria-label={t("Pick your field")} className="wrap relative -mt-18">
      <ScrollRow>
        {[{ name: "", count: all }, ...fields].map(({ name, count }) => {
          const { icon, tone } = fieldLook(name);
          const Icon = name ? icon : Squares2X2Icon;
          const active = category === name;
          const query = new URLSearchParams(
            name ? { ...others, category: name } : others,
          );
          return (
            <li key={name} className="shrink-0">
              <Link
                href={query.size ? `${path}?${query}` : path}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={`group flex h-full w-28 flex-col items-center rounded-2xl px-2 py-3 text-center transition-colors ${
                  active ? "bg-brand text-white" : "hover:bg-brand-soft"
                }`}
              >
                <span
                  className={`grid size-12 place-items-center rounded-2xl transition-transform group-hover:-translate-y-0.5 group-hover:scale-105 ${
                    active ? "bg-sun text-night" : tone
                  }`}
                >
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="mt-2 leading-tight font-bold">
                  {t(name || "All")}
                </span>
                <span
                  className={`text-sm ${active ? "text-white/85" : "text-muted"}`}
                >
                  {t("{count}", { count })}
                </span>
              </Link>
            </li>
          );
        })}
      </ScrollRow>
    </nav>
  );
};

export default FieldRail;
