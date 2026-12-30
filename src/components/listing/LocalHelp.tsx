import { ArrowTopRightOnSquareIcon } from "@heroicons/react/16/solid";
import { getT } from "@/lib/i18n/server";

/** Public services and job sites of Bangladesh. All addresses were opened in December 2026. */
const PLACES = [
  {
    name: "Muktopaath",
    url: "https://muktopaath.gov.bd",
    text: "The government's free e-learning site, in Bangla.",
  },
  {
    name: "Department of Youth Development",
    url: "https://dyd.gov.bd",
    text: "Training for young people in every district.",
  },
  {
    name: "National Skills Development Authority",
    url: "https://nsda.gov.bd",
    text: "Recognised skills training and certificates.",
  },
  {
    name: "NISE",
    url: "https://nise.gov.bd",
    text: "National platform for skills, education, jobs and entrepreneurship.",
  },
  {
    name: "BITAC",
    url: "https://bitac.gov.bd",
    text: "Hands-on technical training for industry.",
  },
  {
    name: "Alljobs by Teletalk",
    url: "https://alljobs.teletalk.com.bd",
    text: "Online applications for government jobs.",
  },
  {
    name: "Bdjobs",
    url: "https://bdjobs.com",
    text: "The largest job site in Bangladesh, for office jobs near you.",
  },
];

const LocalHelp = async () => {
  const t = await getT();
  return (
    <section className="bg-night py-16 text-white">
      <div className="wrap">
        <h2 className="text-4xl sm:text-5xl">{t("Help in Bangladesh")}</h2>
        <p className="mt-3 max-w-2xl text-lg text-white/80">
          {t(
            "Training and jobs outside this website, also if you have no computer at home or live far from Dhaka.",
          )}
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACES.map(({ name, url, text }) => (
            <li key={url} className="reveal">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-white/20 bg-white/5 p-5 transition-colors hover:border-sun hover:bg-white/10"
              >
                <span className="flex items-start justify-between gap-2 text-lg leading-snug font-bold group-hover:text-sun">
                  {t(name)}
                  <ArrowTopRightOnSquareIcon
                    className="mt-1 size-4 shrink-0"
                    aria-hidden
                  />
                </span>
                <span className="mt-1.5 text-white/80">{t(text)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LocalHelp;
