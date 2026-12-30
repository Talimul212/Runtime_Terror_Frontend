import {
  AcademicCapIcon,
  PaperAirplaneIcon,
  SparklesIcon,
  UserPlusIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import hired from "@/assets/photos/hired.jpg";
import { getT } from "@/lib/i18n/server";

const steps = [
  {
    icon: UserPlusIcon,
    title: "Build your profile",
    text: "Add your skills, projects and CV.",
  },
  {
    icon: SparklesIcon,
    title: "See your matches",
    text: "Every job shows which of your skills it needs.",
  },
  {
    icon: AcademicCapIcon,
    title: "Fill the gaps",
    text: "Learn missing skills with free courses.",
  },
  {
    icon: PaperAirplaneIcon,
    title: "Apply",
    text: "Go straight to the original job ad and apply there.",
  },
];

/** From student to employee, in four steps. */
const Journey = async () => {
  const t = await getT();
  return (
    <section className="overflow-hidden bg-night text-white">
      <div className="wrap grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -top-5 -left-5 size-40 rounded-tl-[5rem] bg-sun" />
          <div className="absolute -right-5 -bottom-5 size-40 rounded-br-[5rem] bg-leaf-bright" />
          <Image
            src={hired}
            alt={t(
              "Two people at a desk with papers give each other a high five",
            )}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="relative aspect-4/3 w-full rounded-3xl object-cover"
          />
        </div>
        <div>
          <h2 className="text-4xl sm:text-5xl">
            {t("From campus to your first job")}
          </h2>
          <ol className="mt-9 space-y-7">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="reveal relative flex gap-5">
                {index < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-14 left-7 h-7 w-0.5 bg-white/25"
                  />
                )}
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand">
                  <Icon className="size-7" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl">{t(title)}</h3>
                  <p className="mt-0.5 text-white/80">{t(text)}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/register"
            className="btn btn-sun mt-10 min-h-13 px-7 text-lg"
          >
            {t("Create your free profile")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Journey;
