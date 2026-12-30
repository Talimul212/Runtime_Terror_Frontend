import type { ExperienceLevel } from "./types";

// Keep these lists the same as in the backend (job.interface.ts, user.interface.ts).
export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  "Fresher",
  "Junior",
  "Mid",
];
export const JOB_TYPES = ["Internship", "Part-time", "Full-time", "Freelance"];
export const WORK_MODES = ["Remote", "Hybrid", "On-site"];
export const RESOURCE_TYPES = ["Course", "Video", "Article", "Workshop"];
export const COST_TYPES = ["Free", "Paid"];
export const LANGUAGES = ["Bangla", "English"];
export const REPORT_REASONS = [
  "Fake or asks for money",
  "Link does not work",
  "Wrong information",
  "Something else",
];
export const CAREER_TRACKS = [
  "Web Development",
  "Mobile Development",
  "Data & AI",
  "Design",
  "Marketing & Writing",
  "IT Support & Testing",
  "Sales & Operations",
  "Research & Management",
];

/** The different values that really exist in a list, in alphabetical order. */
export const distinct = (values: (string | undefined)[]) =>
  [...new Set(values.filter((value) => value !== undefined))].sort();
