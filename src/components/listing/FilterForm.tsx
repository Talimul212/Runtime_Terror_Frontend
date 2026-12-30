"use client";

import { useT } from "@/lib/i18n/client";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition, type FormEvent } from "react";

interface Props {
  /** Page that shows the results, such as /jobs */
  action: string;
  selects: { name: string; label: string; options: string[] }[];
  values: Record<string, string>;
}

/** The filters live in the address, so a result can be shared or bookmarked. */
const FilterForm = ({ action, selects, values }: Props) => {
  const t = useT();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, key) => {
      if (typeof value === "string" && value.trim())
        query.set(key, value.trim());
    });
    startTransition(() =>
      router.push(query.size ? `${action}?${query}` : action),
    );
  };

  return (
    <form
      // A new key fills the fields again when the address changes.
      key={JSON.stringify(values)}
      action={action}
      onSubmit={handleSubmit}
      aria-busy={pending}
      className="panel h-fit space-y-4 rounded-3xl p-5 lg:sticky lg:top-32"
    >
      <h2 className="flex items-center gap-2 text-xl">
        <AdjustmentsHorizontalIcon className="size-6 text-brand" aria-hidden />
        {t("Filter")}
      </h2>
      {/* What the search field and the field tiles have set */}
      {Object.entries(values)
        .filter(([key]) => !selects.some(({ name }) => name === key))
        .map(([key, value]) => (
          <input key={key} type="hidden" name={key} value={value} />
        ))}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        {selects.map(({ name, label, options }) => (
          <div key={name}>
            <label htmlFor={name} className="field-label">
              {label}
            </label>
            <select
              id={name}
              name={name}
              defaultValue={values[name] ?? ""}
              onChange={(e) => e.currentTarget.form?.requestSubmit()}
              className="field"
            >
              <option value="">{t("All")}</option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {t(option)}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary w-full"
      >
        {pending ? t("Searching...") : t("Search")}
      </button>
      {Object.keys(values).length > 0 && (
        <p className="text-center">
          <Link href={action} className="link text-sm">
            {t("Clear filters")}
          </Link>
        </p>
      )}
    </form>
  );
};

export default FilterForm;
