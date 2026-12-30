import {
  BriefcaseIcon,
  MagnifyingGlassIcon,
  Squares2X2Icon,
} from "@heroicons/react/20/solid";
import Form from "next/form";
import { getT } from "@/lib/i18n/server";
import { JOB_TYPES } from "@/lib/options";

const SearchBar = async ({ fields }: { fields: string[] }) => {
  const t = await getT();
  const selects = [
    {
      name: "category",
      label: t("Field"),
      icon: Squares2X2Icon,
      options: fields,
    },
    {
      name: "jobType",
      label: t("Job type"),
      icon: BriefcaseIcon,
      options: JOB_TYPES,
    },
  ];
  return (
    <Form
      action="/jobs"
      className="grid gap-1 rounded-2xl bg-white p-2 text-ink shadow-lift md:grid-cols-[1.3fr_1fr_1fr_auto] md:items-center"
    >
      <label className="flex items-center gap-2 px-3">
        <MagnifyingGlassIcon
          className="size-5 shrink-0 text-brand"
          aria-hidden
        />
        <span className="sr-only">{t("Job title, company or skill")}</span>
        <input
          name="search"
          type="search"
          maxLength={100}
          placeholder={t("Job title or skill")}
          className="min-h-12 w-full bg-transparent placeholder:text-muted"
        />
      </label>
      {selects.map(({ name, label, icon: Icon, options }) => (
        <label
          key={name}
          className="flex items-center gap-2 border-line px-3 max-md:border-t md:border-l"
        >
          <Icon className="size-5 shrink-0 text-brand" aria-hidden />
          <span className="sr-only">{label}</span>
          <select
            name={name}
            defaultValue=""
            className="search-select min-h-12 w-full"
          >
            <option value="">{label}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {t(option)}
              </option>
            ))}
          </select>
        </label>
      ))}
      <button type="submit" className="btn btn-sun min-h-13 px-6 text-lg">
        {t("Search")}
      </button>
    </Form>
  );
};

export default SearchBar;
