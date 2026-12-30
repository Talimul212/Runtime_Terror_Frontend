import Link from "next/link";
import { getGuides } from "@/lib/guides";
import { getLang, getT } from "@/lib/i18n/server";
import Logo from "./Logo";

const Footer = async () => {
  const [t, lang] = await Promise.all([getT(), getLang()]);
  const columns = [
    {
      title: t("Find work"),
      links: [
        { name: t("All jobs"), href: "/jobs" },
        { name: t("Internships"), href: "/jobs?jobType=Internship" },
        { name: t("Jobs for freshers"), href: "/jobs?experienceLevel=Fresher" },
        { name: t("Freelance"), href: "/jobs?jobType=Freelance" },
      ],
    },
    {
      title: t("Learn"),
      links: [
        { name: t("All courses"), href: "/resources" },
        { name: t("Free courses"), href: "/resources?cost=Free" },
        { name: t("Courses in Bangla"), href: "/resources?language=Bangla" },
        { name: t("How it works"), href: "/about" },
      ],
    },
    {
      title: t("Career guides"),
      links: getGuides(lang)
        .slice(0, 4)
        .map(({ slug, title }) => ({ name: title, href: `/blog/${slug}` })),
    },
  ];

  return (
    <footer className="border-t-8 border-brand bg-surface">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1.6fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-muted">
            {t(
              "Built to support UN Sustainable Development Goal 8: decent work for young people.",
            )}
          </p>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="mb-3 text-lg">{title}</h2>
            <ul className="space-y-2.5">
              {links.map(({ name, href }) => (
                <li key={href}>
                  <Link href={href} className="font-medium hover:text-brand">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="wrap border-t border-line py-5 text-sm text-muted">
        {t("Real jobs from")}{" "}
        <a
          href="https://himalayas.app"
          target="_blank"
          rel="noopener"
          className="link"
        >
          Himalayas
        </a>
        . {t("Photos from Unsplash.")}
      </p>
    </footer>
  );
};

export default Footer;
