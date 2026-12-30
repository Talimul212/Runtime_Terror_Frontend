import Image from "next/image";
import Link from "next/link";
import graduates from "@/assets/photos/graduates.jpg";
import { getT } from "@/lib/i18n/server";

/** Last call to action of a public page. */
const FinalCall = async () => {
  const t = await getT();
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep text-white">
      <Image
        src={graduates}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand-deep via-brand-deep/80 to-brand-deep/40" />
      <div className="wrap py-24 text-center sm:py-32">
        <h2 className="mx-auto max-w-3xl text-4xl sm:text-6xl">
          {t("Your first job starts with one skill")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
          {t(
            "Add your skills and see your matches in a minute, with the reason for each one. It is free.",
          )}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="btn btn-sun min-h-13 px-7 text-lg">
            {t("Find my matches")}
          </Link>
          <Link
            href="/jobs"
            className="btn min-h-13 border-2 border-white/60 px-7 text-lg hover:bg-white hover:text-brand"
          >
            {t("Look at all jobs")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCall;
