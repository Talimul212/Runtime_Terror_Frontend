import {
  BeakerIcon,
  BriefcaseIcon,
  BookOpenIcon,
  Cog6ToothIcon,
  CurrencyDollarIcon,
  MicrophoneIcon,
  UserGroupIcon,
  BugAntIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CpuChipIcon,
  DevicePhoneMobileIcon,
  LifebuoyIcon,
  MegaphoneIcon,
  PaintBrushIcon,
  PencilSquareIcon,
  ServerStackIcon,
  WifiIcon,
} from "@heroicons/react/24/solid";

const tones = {
  blue: "bg-brand-soft text-brand",
  sun: "bg-sun-soft text-[#8a5a00]",
  leaf: "bg-leaf-soft text-leaf",
  coral: "bg-coral-soft text-coral",
  violet: "bg-violet-soft text-violet",
};

/** Icon and colour of each field. */
const fields = {
  Frontend: { icon: CodeBracketIcon, tone: tones.blue },
  Backend: { icon: ServerStackIcon, tone: tones.violet },
  Mobile: { icon: DevicePhoneMobileIcon, tone: tones.leaf },
  Data: { icon: ChartBarIcon, tone: tones.sun },
  "AI/ML": { icon: CpuChipIcon, tone: tones.coral },
  Design: { icon: PaintBrushIcon, tone: tones.coral },
  Marketing: { icon: MegaphoneIcon, tone: tones.blue },
  Writing: { icon: PencilSquareIcon, tone: tones.leaf },
  Support: { icon: LifebuoyIcon, tone: tones.violet },
  Networking: { icon: WifiIcon, tone: tones.sun },
  Testing: { icon: BugAntIcon, tone: tones.coral },
  Research: { icon: BeakerIcon, tone: tones.leaf },
  Programming: { icon: CommandLineIcon, tone: tones.violet },
  Sales: { icon: CurrencyDollarIcon, tone: tones.leaf },
  HR: { icon: UserGroupIcon, tone: tones.violet },
  Operations: { icon: Cog6ToothIcon, tone: tones.sun },
  Education: { icon: BookOpenIcon, tone: tones.coral },
  "AI Training": { icon: MicrophoneIcon, tone: tones.violet },
  "Soft Skills": { icon: ChatBubbleLeftRightIcon, tone: tones.sun },
  Management: { icon: ClipboardDocumentCheckIcon, tone: tones.blue },
};

export const FIELDS = Object.keys(fields);

export const fieldLook = (field = "") =>
  field in fields
    ? fields[field as keyof typeof fields]
    : { icon: BriefcaseIcon, tone: tones.blue };

/** Id of a YouTube video or playlist, or null for any other address. */
export const youtubeId = (url: string) => {
  const video = /youtube\.com\/watch\?v=([\w-]{11})/.exec(url)?.[1];
  const playlist = /youtube\.com\/playlist\?list=([\w-]+)/.exec(url)?.[1];
  return video || playlist ? { video, playlist } : null;
};

/** Cover picture of a course: its own one, or the one of the YouTube video. */
export const courseCover = ({
  url,
  image,
}: {
  url: string;
  image?: string;
}) => {
  const video = youtubeId(url)?.video;
  return (
    image ?? (video ? `https://i.ytimg.com/vi/${video}/hqdefault.jpg` : null)
  );
};

/** Colour of each job type */
export const typeTone: Record<string, string> = {
  Internship: "bg-sun text-night",
  "Full-time": "bg-brand text-white",
  "Part-time": "bg-violet text-white",
  Freelance: "bg-coral text-white",
};
