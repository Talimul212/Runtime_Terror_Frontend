import type { Metadata } from "next";
import Link from "next/link";
import books from "@/assets/photos/books.jpg";
import ActiveFilters from "@/components/listing/ActiveFilters";
import FieldRail from "@/components/listing/FieldRail";
import FilterForm from "@/components/listing/FilterForm";
import HeaderSearch from "@/components/listing/HeaderSearch";
import LocalHelp from "@/components/listing/LocalHelp";
import Pagination from "@/components/listing/Pagination";
import QuickFilter from "@/components/listing/QuickFilter";
import ResourceItem from "@/components/listing/ResourceItem";
import Notice from "@/components/ui/Notice";
import PageHeader from "@/components/ui/PageHeader";
import { getResources, pickFilters, searchResources } from "@/lib/data";
import { getT } from "@/lib/i18n/server";
import { COST_TYPES, distinct, LANGUAGES, RESOURCE_TYPES } from "@/lib/options";

export const metadata: Metadata = {
  title: "Free Courses in English and Bangla",
  description:
    "Courses and videos from YouTube, Microsoft, Harvard, Cisco and others that teach the skills employers ask for.",
  alternates: { canonical: "/resources" },
};

const PER_PAGE = 18;

export default async function Page({ searchParams }: PageProps<"/resources">) {
  const params = await searchParams;
  const filters = pickFilters(params, [
    "search",
    "category",
    "language",
    "type",
    "cost",
  ]);
  const page = Math.max(1, Math.trunc(Number(params.page)) || 1);
  const [t, all, { items: resources, total, error }] = await Promise.all([
    getT(),
    getResources(),
    searchResources({
      ...filters,
      page: String(page),
      limit: String(PER_PAGE),
    }),
  ]);
  const free = all.items.filter((item) => item.cost === "Free").length;

  const fields = distinct(all.items.map((item) => item.category))
    .map((name) => ({
      name,
      count: all.items.filter((item) => item.category === name).length,
    }))
    .sort((a, b) => b.count - a.count);

  return (
    <>
      <PageHeader
        photo={books}
        overlap
        title={t("Learn the skills that jobs ask for")}
        text={t(
          "{count} courses and videos, {free} of them free. Watch many of them right here.",
          { count: all.total, free },
        )}
      >
        <HeaderSearch
          path="/resources"
          placeholder={t("Title, platform or skill")}
          filters={filters}
        />
        <QuickFilter
          path="/resources"
          name="language"
          options={LANGUAGES}
          filters={filters}
        />
      </PageHeader>
      <FieldRail path="/resources" filters={filters} fields={fields} />
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[17rem_1fr]">
        <FilterForm
          action="/resources"
          values={filters}
          selects={[
            { name: "language", label: t("Language"), options: LANGUAGES },
            { name: "cost", label: t("Cost"), options: COST_TYPES },
            {
              name: "type",
              label: t("Type"),
              options: RESOURCE_TYPES.filter((type) =>
                all.items.some((item) => item.type === type),
              ),
            },
          ]}
        />
        <section aria-live="polite">
          <ActiveFilters path="/resources" filters={filters} />
          {error ? (
            <Notice title={t("Courses could not be loaded")}>
              {t("Please refresh the page in a moment.")}
            </Notice>
          ) : resources.length === 0 ? (
            <Notice title={t("No courses fit these filters")}>
              <Link href="/resources" className="link">
                {t("See all courses")}
              </Link>
            </Notice>
          ) : (
            <>
              <h2 className="mb-3 text-2xl">
                {t(total === 1 ? "{count} course" : "{count} courses", {
                  count: total,
                })}
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {resources.map((resource) => (
                  <ResourceItem key={resource._id} resource={resource} />
                ))}
              </div>
              <Pagination
                path="/resources"
                filters={filters}
                page={page}
                pages={Math.ceil(total / PER_PAGE)}
              />
            </>
          )}
        </section>
      </div>
      <LocalHelp />
    </>
  );
}
