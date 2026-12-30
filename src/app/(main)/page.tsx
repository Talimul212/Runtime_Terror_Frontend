import type { Metadata } from "next";
import Link from "next/link";
import AiToolCards from "@/components/ai/AiToolCards";
import CompanyStrip from "@/components/home/CompanyStrip";
import CourseTabs from "@/components/home/CourseTabs";
import FinalCall from "@/components/home/FinalCall";
import Hero from "@/components/home/Hero";
import JobTabs from "@/components/home/JobTabs";
import Journey from "@/components/home/Journey";
import SkillPicker from "@/components/home/SkillPicker";
import GuideItem from "@/components/listing/GuideItem";
import Faq from "@/components/ui/Faq";
import Notice from "@/components/ui/Notice";
import SectionHead from "@/components/ui/SectionHead";
import {
  type Filters,
  getJobSummary,
  getResources,
  getStartMatches,
  searchJobs,
} from "@/lib/data";
import { FAQ } from "@/lib/faq";
import { getGuides } from "@/lib/guides";
import { getLang, getT } from "@/lib/i18n/server";
import { fieldLook } from "@/lib/look";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const TABS: { name: string; filters: Filters }[] = [
  { name: "Newest", filters: {} },
  { name: "Internship", filters: { jobType: "Internship" } },
  { name: "Full-time", filters: { jobType: "Full-time" } },
  { name: "Part-time", filters: { jobType: "Part-time" } },
  { name: "Freelance", filters: { jobType: "Freelance" } },
];

/** Almost every job asks for these, so they say little about a person. */
const GENERAL = ["Communication", "English", "Research", "Attention to Detail"];
/** Skills that are switched on when the page opens */
const START_SKILLS = 2;

export default async function HomePage() {
  const [t, lang, summary, { items: resources }, { items: recent }, ...lists] =
    await Promise.all([
      getT(),
      getLang(),
      getJobSummary(),
      getResources(),
      searchJobs({ limit: "60" }),
      ...TABS.map(({ filters }) => searchJobs({ ...filters, limit: "6" })),
    ]);
  const skills = summary.skills.map(({ name }) => name);
  const startSkills = skills
    .filter((skill) => !GENERAL.includes(skill))
    .slice(0, START_SKILLS);
  const start = await getStartMatches(startSkills);

  const free = resources.filter((item) => item.cost === "Free");
  const fields = summary.categories.slice(0, 12);
  const tabs = TABS.map(({ name }, index) => ({
    name,
    jobs: lists[index]!.items,
    total: lists[index]!.total,
  })).filter(({ jobs }) => jobs.length > 0);

  return (
    <>
      <Hero
        fields={summary.categories.map(({ name }) => name).sort()}
        // An internship says best what this website is about.
        job={[...recent]
          .sort(
            (a, b) =>
              Number(b.jobType === "Internship") -
              Number(a.jobType === "Internship"),
          )
          .find((job) => job.logo && job.requiredSkills.length > 1)}
        stats={[
          { value: summary.total, label: "open jobs" },
          { value: summary.companies, label: "companies" },
          { value: summary.categories.length, label: "career fields" },
          { value: free.length, label: "free courses" },
        ]}
      />
      <CompanyStrip jobs={recent} />

      {skills.length > 0 && (
        <SkillPicker
          popular={skills.slice(0, 14)}
          start={{ skills: startSkills, result: start }}
        />
      )}

      <section className="wrap pb-20">
        <SectionHead title={t("Jobs open now")}>
          <Link href="/jobs" className="btn btn-primary">
            {t("See all {count} jobs", { count: summary.total })}
          </Link>
        </SectionHead>
        {tabs.length > 0 ? (
          <JobTabs tabs={tabs} />
        ) : (
          <Notice
            title={t(
              lists[0]!.error
                ? "Jobs could not be loaded"
                : "There are no jobs yet",
            )}
          />
        )}
      </section>

      {fields.length > 0 && (
        <section className="border-y border-line bg-surface py-20">
          <div className="wrap">
            <h2 className="text-center text-4xl sm:text-5xl">
              {t("Pick your field")}
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {fields.map(({ name: field, count }) => {
                const { icon: Icon, tone } = fieldLook(field);
                return (
                  <li key={field} className="reveal">
                    <Link
                      href={`/jobs?category=${encodeURIComponent(field)}`}
                      className={`group relative flex h-full min-h-40 flex-col justify-end overflow-hidden rounded-3xl p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lift ${tone}`}
                    >
                      <Icon
                        className="absolute -top-3 -right-3 size-24 opacity-20 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:opacity-40"
                        aria-hidden
                      />
                      <span className="font-display text-xl leading-tight font-extrabold text-ink">
                        {t(field)}
                      </span>
                      <span className="mt-0.5 font-bold">
                        {t(count === 1 ? "{count} job" : "{count} jobs", {
                          count,
                        })}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="wrap py-20">
        <SectionHead
          title={t("AI that knows your skills")}
          text={t(
            "Three tools that plan, compare and check for you. Free with your account.",
          )}
        />
        <AiToolCards />
      </section>

      <Journey />

      {free.length > 0 && (
        <section className="wrap py-20">
          <SectionHead
            title={t("Learn it free, then apply")}
            text={t(
              "Courses from YouTube, Microsoft, Harvard, Cisco and more, in English and Bangla.",
            )}
          >
            <Link href="/resources?cost=Free" className="btn btn-quiet">
              {t("See all {count} free courses", { count: free.length })}
            </Link>
          </SectionHead>
          <CourseTabs courses={free} />
        </section>
      )}

      <section className="wrap pb-20">
        <SectionHead title={t("Career guides")}>
          <Link href="/blog" className="btn btn-quiet">
            {t("See all guides")}
          </Link>
        </SectionHead>
        <div className="grid gap-5 md:grid-cols-3">
          {getGuides(lang)
            .slice(0, 3)
            .map((guide) => (
              <GuideItem key={guide.slug} guide={guide} />
            ))}
        </div>
      </section>

      <section className="wrap grid gap-8 pb-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-4xl sm:text-5xl">{t("Good to know")}</h2>
        <Faq
          items={FAQ.map(({ question, answer }) => ({
            question: t(question),
            answer: t(answer),
          }))}
        />
      </section>

      <FinalCall />
    </>
  );
}
