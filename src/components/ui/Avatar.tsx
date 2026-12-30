const Avatar = ({
  name,
  className = "size-6 rounded-lg text-xs",
}: {
  name: string;
  className?: string;
}) => (
  <span
    aria-hidden
    className={`grid shrink-0 place-items-center bg-sun font-extrabold text-night ${className}`}
  >
    {name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("")}
  </span>
);

export default Avatar;
