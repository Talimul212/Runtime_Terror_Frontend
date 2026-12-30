import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import Form from "next/form";
import { getT } from "@/lib/i18n/server";

interface Props {
  path: string;
  placeholder: string;
  /** All filters in use. The other ones stay when somebody searches. */
  filters: Record<string, string>;
}

/** The large search field in the photo of a list. */
const HeaderSearch = async ({ path, placeholder, filters }: Props) => {
  const t = await getT();
  const { search, ...others } = filters;
  return (
    <Form
      // A new key fills the field again when the address changes.
      key={search}
      action={path}
      className="mt-8 flex max-w-2xl animate-rise gap-2 rounded-2xl bg-white p-2 text-ink shadow-lift [animation-delay:200ms]"
    >
      <label className="flex min-w-0 flex-1 items-center gap-3 pl-3">
        <MagnifyingGlassIcon
          className="size-6 shrink-0 text-brand"
          aria-hidden
        />
        <span className="sr-only">{placeholder}</span>
        <input
          name="search"
          type="search"
          maxLength={100}
          defaultValue={search}
          placeholder={placeholder}
          className="min-h-12 w-full min-w-0 bg-transparent text-lg placeholder:text-muted"
        />
      </label>
      {Object.entries(others).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <button type="submit" className="btn btn-sun min-h-12 text-lg sm:px-7">
        {t("Search")}
      </button>
    </Form>
  );
};

export default HeaderSearch;
