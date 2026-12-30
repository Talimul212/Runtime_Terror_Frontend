import {
  AcademicCapIcon,
  BriefcaseIcon,
  LanguageIcon,
  ScaleIcon,
  SparklesIcon,
  UserPlusIcon,
} from "@heroicons/react/24/solid";
import type { Metadata } from "next";
import Image from "next/image";
import friends from "@/assets/photos/friends.jpg";
import group from "@/assets/photos/group.jpg";
import MatchCalculator from "@/components/about/MatchCalculator";
import FinalCall from "@/components/home/FinalCall";
import Faq from "@/components/ui/Faq";
import PageHeader from "@/components/ui/PageHeader";
import SectionHead from "@/components/ui/SectionHead";
import { FAQ } from "@/lib/faq";
import { getT } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "How SkillMatch Works",
  description:
    "How SkillMatch compares your skills with jobs and courses, and how it explains every suggestion.",
  alternates: { canonical: "/about" },
};

const steps = [
  {
    icon: UserPlusIcon,
    tone: "bg-sun text-night",
    title: "Tell us what you can do",
    text: "Add your skills, your projects and the career track you want. You can also save the text of your CV.",
  },
  {
    icon: SparklesIcon,
    tone: "bg-brand text-white",
    title: "See the jobs that fit",
    text: "We compare your skills with the skills each job asks for. Skills you already have get a tick.",
  },
  {
    icon: AcademicCapIcon,
    tone: "bg-leaf text-white",
    title: "Learn what is missing",
    text: "For skills you do not have yet, pick a course or a video. Many are free.",
  },
];

const rules = [
  {
    name: "Skills: 70 points",
    points: 70,
    look: "bg-brand text-white",
    text: "The share of the skills in the ad that you have. “Node.js” and “node js” are the same skill. An ad with fewer than three skills cannot give all 70.",
  },
  {
    name: "Experience level: 15 points",
    points: 15,
    look: "bg-sun text-night",
    text: "All of them if you have the level, 8 if you are one level below it.",
  },
  {
    name: "Track or interest: 15 points",
    points: 15,
    look: "bg-leaf text-white",
    text: "If the job is in the field of your career track or about one of your interests.",
  },
];

const goals = [
  {
    icon: BriefcaseIcon,
    title: "Work you can do from any district",
    text: "Remote jobs do not ask if you live in Dhaka or in a village.",
  },
  {
    icon: ScaleIcon,
    title: "The same rules for everyone",
    text: "The match looks only at skills, level and interests. It never looks at your name, gender or university.",
  },
  {
    icon: LanguageIcon,
    title: "English and Bangla",
    text: "The website, the career guides and part of the courses are also in Bangla.",
  },
];

export default async function Page() {
  const t = await getT();
  return (
    <>
      <PageHeader
        photo={friends}
        focus="50% 25%"
        title={t("How SkillMatch works")}
        text={t(
          "Simple rules, no secrets. Every suggestion tells you why it is there.",
        )}
      />
      <section className="wrap py-16">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, tone, title, text }, index) => (
            <li
              key={title}
              className="panel reveal group relative overflow-hidden rounded-3xl p-7 transition duration-200 hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                aria-hidden
                className="absolute -top-6 right-3 font-display text-[8rem] leading-none font-extrabold text-brand-soft"
              >
                {t("{count}", { count: index + 1 })}
              </span>
              <span
                className={`relative mb-5 grid size-16 place-items-center rounded-2xl transition-transform group-hover:scale-110 ${tone}`}
              >
                <Icon className="size-8" aria-hidden />
              </span>
              <h2 className="relative text-2xl">{t(title)}</h2>
              <p className="relative mt-2 text-muted">{t(text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-brand-soft py-16">
        <div className="wrap">
          <SectionHead
            title={t("How the match % is made")}
            text={t("Change the skills and see how the number moves.")}
          />
          <MatchCalculator />
          <dl className="mt-6 grid gap-5 md:grid-cols-3">
            {rules.map(({ name, text, points, look }) => (
              <div
                key={name}
                className={`relative overflow-hidden rounded-3xl p-6 ${look}`}
              >
                <dt className="font-display text-xl font-extrabold">
                  <span
                    aria-hidden
                    className="mb-2 block text-6xl leading-none"
                  >
                    {t("{count}", { count: points })}
                  </span>
                  {t(name)}
                </dt>
                <dd className="mt-2 opacity-90">{t(text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid items-center gap-12 py-20 lg:grid-cols-2">
        <Image
          src={group}
          alt={t("Young people look at a laptop together")}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-4/3 w-full rounded-3xl object-cover"
        />
        <div>
          <h2 className="text-4xl sm:text-5xl">
            {t("Decent work for young people")}
          </h2>
          <p className="mt-3 text-lg text-muted">
            {t(
              "That is UN Sustainable Development Goal 8, and the reason for this website.",
            )}
          </p>
          <ul className="mt-7 space-y-6">
            {goals.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl">{t(title)}</h3>
                  <p className="mt-0.5 text-muted">{t(text)}</p>
                </div>
              </li>
            ))}
          </ul>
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
