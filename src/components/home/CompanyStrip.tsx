import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import type { Job } from "@/lib/types";

/** Logos of the companies that have an open job here now. A click shows their jobs. */
const CompanyStrip = async ({ jobs }: { jobs: Job[] }) => {
  const t = await getT();
  const companies = [
    ...new Map(
      jobs.filter((job) => job.logo).map((job) => [job.company, job.logo]),
    ),
  ].slice(0, 24);
  if (companies.length < 6) return null;

  return (
    <section
      aria-label={t("Companies hiring now")}
      className="overflow-hidden border-b border-line bg-surface py-6"
    >
      <p className="mb-5 text-center font-bold text-muted">
        {t("Companies hiring now")}
      </p>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {companies.map(([company, logo]) => (
              <li key={company}>
                <Link
                  href={`/jobs?search=${encodeURIComponent(company)}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="mx-3 flex items-center gap-3 rounded-2xl border border-line bg-surface py-2 pr-5 pl-2 font-bold whitespace-nowrap transition-colors hover:border-brand hover:text-brand"
                >
                  <img
                    src={logo}
                    alt=""
                    loading="lazy"
                    className="size-11 rounded-xl object-contain"
                  />
                  {company}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
};

export default CompanyStrip;
