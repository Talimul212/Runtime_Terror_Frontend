import type { Metadata } from "next";
import Link from "next/link";
import team from "@/assets/photos/team.jpg";
import ActiveFilters from "@/components/listing/ActiveFilters";
import FieldRail from "@/components/listing/FieldRail";
import FilterForm from "@/components/listing/FilterForm";
import HeaderSearch from "@/components/listing/HeaderSearch";
import JobItem from "@/components/listing/JobItem";
import Pagination from "@/components/listing/Pagination";
import QuickFilter from "@/components/listing/QuickFilter";
import Notice from "@/components/ui/Notice";
import PageHeader from "@/components/ui/PageHeader";
import { getJobSummary, pickFilters, searchJobs } from "@/lib/data";
import { getT } from "@/lib/i18n/server";
import { EXPERIENCE_LEVELS, JOB_TYPES, WORK_MODES } from "@/lib/options";

export const metadata: Metadata = {
  title: "Entry-Level Jobs and Internships",
  description:
    "Browse internships, part-time and full-time jobs for students and fresh graduates, and see the skills each job needs.",
  alternates: { canonical: "/jobs" },
};

const FILTERS = [
  "search",
  "category",
  "location",
  "jobType",
  "workMode",
  "experienceLevel",
];

const PER_PAGE = 18;

export default async function Page({ searchParams }: PageProps<"/jobs">) {
  const params = await searchParams;
  const filters = pickFilters(params, FILTERS);
  const page = Math.max(1, Math.trunc(Number(params.page)) || 1);
  const [t, summary, { items: jobs, total, error }] = await Promise.all([
    getT(),
    getJobSummary(),
    searchJobs({ ...filters, page: String(page), limit: String(PER_PAGE) }),
  ]);
  const locations = summary.locations.map(({ name }) => name).sort();

  return (
    <>
      <PageHeader
        photo={team}
        overlap
        title={t("Jobs and internships")}
        text={t(
          "{count} real entry-level jobs you can do from Bangladesh. The list is updated every day.",
          { count: summary.total },
        )}
      >
        <HeaderSearch
          path="/jobs"
          placeholder={t("Title, company or skill")}
          filters={filters}
        />
        <QuickFilter
          path="/jobs"
          name="jobType"
          options={JOB_TYPES}
          filters={filters}
        />
      </PageHeader>
      <FieldRail path="/jobs" filters={filters} fields={summary.categories} />
      <div className="wrap grid gap-8 py-10 lg:grid-cols-[17rem_1fr]">
        <FilterForm
          action="/jobs"
          values={filters}
          selects={[
            // While all jobs are remote, the places are all the same.
            ...(locations.length > 1
              ? [
                  {
                    name: "location",
                    label: t("Location"),
                    options: locations,
                  },
                  {
                    name: "workMode",
                    label: t("Work mode"),
                    options: WORK_MODES,
                  },
                ]
              : []),
            { name: "jobType", label: t("Job type"), options: JOB_TYPES },
            {
              name: "experienceLevel",
              label: t("Experience"),
              options: EXPERIENCE_LEVELS,
            },
          ]}
        />
        <section aria-live="polite">
          <ActiveFilters path="/jobs" filters={filters} />
          {error ? (
            <Notice title={t("Jobs could not be loaded")}>
              {t("Please refresh the page in a moment.")}
            </Notice>
          ) : jobs.length === 0 ? (
            <Notice title={t("No jobs fit these filters")}>
              <Link href="/jobs" className="link">
                {t("See all jobs")}
              </Link>
            </Notice>
          ) : (
            <>
              <h2 className="mb-3 text-2xl">
                {t(total === 1 ? "{count} job" : "{count} jobs", {
                  count: total,
                })}
              </h2>
              <div className="grid gap-5 md:grid-cols-2">
                {jobs.map((job) => (
                  <JobItem key={job._id} job={job} />
                ))}
              </div>
              <Pagination
                path="/jobs"
                filters={filters}
                page={page}
                pages={Math.ceil(total / PER_PAGE)}
              />
            </>
          )}
        </section>
      </div>
    </>
  );
}
