/** The face of CareerBot, in the colours of the logo. It blinks. */
const BotFace = ({ className = "size-10" }: { className?: string }) => (
  <svg
    viewBox="0 0 48 48"
    aria-hidden
    className={`shrink-0 drop-shadow-md ${className}`}
  >
    <path
      d="M24 9V4"
      className="stroke-leaf-bright"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <circle cx="24" cy="4" r="3" className="fill-sun" />
    <rect x="1" y="20" width="6" height="12" rx="3" className="fill-sun" />
    <rect
      x="41"
      y="20"
      width="6"
      height="12"
      rx="3"
      className="fill-leaf-bright"
    />
    <rect x="5" y="9" width="38" height="34" rx="13" className="fill-white" />
    <rect x="10" y="15" width="28" height="20" rx="9" className="fill-brand" />
    <g className="origin-center animate-blink fill-white [transform-box:fill-box]">
      <circle cx="18.5" cy="23" r="3" />
      <circle cx="29.5" cy="23" r="3" />
    </g>
    <path
      d="M19.5 29.5c2.6 2 6.4 2 9 0"
      fill="none"
      className="stroke-sun"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export default BotFace;
