import type { User } from "@/lib/types";

const Part = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="mt-5">
    <h2 className="mb-2 border-b-2 border-brand pb-1 text-lg text-brand">
      {title}
    </h2>
    {children}
  </section>
);

/**
 * The CV as it is printed. One column and plain text, so that the
 * software of employers can read it too.
 */
const CvPaper = ({ cv }: { cv: Partial<User> }) => {
  const contact = [cv.email, cv.phone, cv.city, cv.website].filter(Boolean);
  const projects = (cv.projects ?? []).filter((text) => text.trim());

  return (
    <article className="min-h-[60rem] bg-white p-8 text-[0.95rem] leading-normal text-black shadow-lift wrap-anywhere sm:p-12 print:min-h-0 print:p-0 print:shadow-none">
      <h1 className="text-4xl">{cv.fullName}</h1>
      {(cv.jobTitle || cv.careerTrack) && (
        <p className="mt-1 text-lg font-bold text-brand">
          {cv.jobTitle || cv.careerTrack}
        </p>
      )}
      <p className="mt-2">{contact.join("  |  ")}</p>

      {cv.summary?.trim() && (
        <Part title="Summary">
          <p className="whitespace-pre-line">{cv.summary}</p>
        </Part>
      )}
      {cv.skills && cv.skills.length > 0 && (
        <Part title="Skills">
          <p>{cv.skills.join(", ")}</p>
        </Part>
      )}
      {cv.companyName && (
        <Part title="Work experience">
          <p>
            <span className="font-bold">{cv.jobTitle || "Employee"}</span>,{" "}
            {cv.companyName}
          </p>
        </Part>
      )}
      {projects.length > 0 && (
        <Part title="Projects and experience">
          <div className="space-y-3.5">
            {projects.map((text, index) => {
              // More than one line: a title with points below it
              const [first, ...points] = text
                .split("\n")
                .filter((line) => line.trim());
              return points.length === 0 ? (
                <p key={index}>{first}</p>
              ) : (
                <div key={index} className="break-inside-avoid">
                  <h3>{first}</h3>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    {points.map((point, line) => (
                      <li key={line}>{point.replace(/^[•*-]\s*/, "")}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Part>
      )}
      {cv.education && (
        <Part title="Education">
          <p>{cv.education}</p>
        </Part>
      )}
    </article>
  );
};

export default CvPaper;
