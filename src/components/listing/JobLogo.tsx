import { fieldLook } from "@/lib/look";
import type { Job } from "@/lib/types";

/** The company logo. The icon of the field shows while it loads or if there is none. */
const JobLogo = ({
  job,
  className = "size-14",
}: {
  job: Job;
  className?: string;
}) => {
  const { icon: Icon, tone } = fieldLook(job.category);
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-2xl ${tone} ${className}`}
    >
      <Icon className="size-1/2" aria-hidden />
      {job.logo && (
        <img
          src={job.logo}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full bg-white object-contain"
        />
      )}
    </span>
  );
};

export default JobLogo;
