import { CheckIcon } from "@heroicons/react/20/solid";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideItem from "@/components/listing/GuideItem";
import ShareButton from "@/components/listing/ShareButton";
import { getGuides, guidePhotos, readingMinutes } from "@/lib/guides";
import { getLang, getT } from "@/lib/i18n/server";

const loadGuide = async (params: Promise<{ slug: string }>) => {
  const [{ slug }, lang] = await Promise.all([params, getLang()]);
  const guides = getGuides(lang);
  return { guides, index: guides.findIndex((guide) => guide.slug === slug) };
};

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { guides, index } = await loadGuide(params);
  const guide = guides[index];
  if (!guide) return { title: "Guide not found" };
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/blog/${guide.slug}` },
  };
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const [t, { guides, index }] = await Promise.all([getT(), loadGuide(params)]);
  const guide = guides[index];
  if (!guide) notFound();
  // The next three guides. After the last one comes the first again.
  const more = [1, 2, 3].map((step) => guides[(index + step) % guides.length]!);

  return (
    <>
      <div
        aria-hidden
        className="read-progress fixed inset-x-0 top-0 z-60 h-1.5 bg-sun"
      />
      <article>
        <header className="relative isolate overflow-hidden bg-night text-white">
          <Image
            src={guidePhotos[guide.slug]!}
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover"
            preload
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/75 to-night/30" />
          <div className="wrap pt-32 pb-12 sm:pt-48">
            <Link
              href="/blog"
              className="font-bold text-sun underline-offset-4 hover:underline"
            >
              {t("All guides")}
            </Link>
            <h1 className="mt-3 max-w-4xl text-4xl sm:text-6xl">
              {guide.title}
            </h1>
            <p className="mt-4 text-lg text-white/90">{guide.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ShareButton title={guide.title} />
              <span className="font-bold">
                {t("{count} min read", { count: readingMinutes(guide) })}
              </span>
            </div>
          </div>
        </header>
        <div className="wrap grid gap-8 py-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <nav
            aria-label={t("In this guide")}
            className="h-fit rounded-3xl bg-night p-6 text-white lg:sticky lg:top-32"
          >
            <p className="font-display text-xl font-extrabold">
              {t("In this guide")}
            </p>
            <ol className="mt-4 space-y-1">
              {guide.sections.map(({ heading }, number) => (
                <li key={heading}>
                  <a
                    href={`#part-${number + 1}`}
                    className="flex gap-3 rounded-xl p-2 leading-snug font-medium transition-colors hover:bg-white/10 hover:text-sun"
                  >
                    <span className="font-extrabold text-sun">
                      {t("{count}", { count: number + 1 })}
                    </span>
                    {heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl space-y-5">
            {guide.sections.map(({ heading, points }, number) => (
              <section
                key={heading}
                id={`part-${number + 1}`}
                className="panel scroll-mt-32 rounded-3xl p-6 sm:p-8"
              >
                <h2 className="flex items-center gap-3.5 text-2xl">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sun text-xl text-night">
                    {t("{count}", { count: number + 1 })}
                  </span>
                  {heading}
                </h2>
                <ul className="mt-5 space-y-3.5 text-lg leading-relaxed">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <CheckIcon
                        className="mt-1 size-5 shrink-0 text-leaf"
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="flex flex-wrap gap-3 pt-4">
              <Link href="/jobs" className="btn btn-primary">
                {t("Look at jobs")}
              </Link>
              <Link href="/resources" className="btn btn-quiet">
                {t("Find a course")}
              </Link>
            </p>
          </div>
        </div>
      </article>
      <section className="bg-brand-soft py-14">
        <div className="wrap">
          <h2 className="mb-6 text-3xl">{t("Read next")}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((item) => (
              <GuideItem key={item.slug} guide={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
