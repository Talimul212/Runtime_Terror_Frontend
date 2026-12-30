export type ExperienceLevel = "Fresher" | "Junior" | "Mid";

export type UserRole = "user" | "company" | "admin";

export interface User {
  _id: string;
  fullName: string;
  email: string;
  role?: UserRole;
  education?: string;
  experienceLevel?: ExperienceLevel;
  careerTrack?: string;
  skills?: string[];
  projects?: string[];
  careerInterests?: string[];
  cvText?: string;
  companyName?: string;
  jobTitle?: string;
  summary?: string;
  phone?: string;
  city?: string;
  website?: string;
}

export interface Salary {
  min: number;
  max: number;
  currency: string;
  /** hourly, monthly, annual... */
  period: string;
}

export interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  category?: string;
  description?: string;
  requiredSkills: string[];
  experienceLevel: ExperienceLevel;
  jobType: "Internship" | "Part-time" | "Full-time" | "Freelance";
  workMode: "Remote" | "Hybrid" | "On-site";
  url?: string;
  /** Website a real job comes from, such as Himalayas */
  source?: string;
  logo?: string;
  salary?: Salary;
  postedAt?: string;
  expiresAt?: string;
  createdAt?: string;
  /** The company account that added it. Only admins get this */
  postedBy?: string;
  /** Only admins and the company itself get hidden jobs */
  hidden?: boolean;
}

export interface Count {
  name: string;
  count: number;
}
/** Numbers over all open jobs */
export interface JobSummary {
  total: number;
  companies: number;
  categories: Count[];
  locations: Count[];
  skills: Count[];
}

export interface Resource {
  _id: string;
  title: string;
  description?: string;
  type: "Course" | "Video" | "Article" | "Workshop";
  category?: string;
  platform: string;
  url: string;
  cost: "Free" | "Paid";
  relatedSkills: string[];
  language?: "English" | "Bangla";
  /** Who made it, such as a YouTube channel */
  author?: string;
  minutes?: number;
  image?: string;
  updatedAt?: string;
}

/** Every answer of the backend has this shape. */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: { page: number; limit: number; total: number };
}

export interface AuthResponse {
  user: User;
  token: string;
}

/** Why something is recommended. The rules are in the backend (job.match.ts, user.service.ts). */
interface Match {
  matchedSkills: string[];
  reasons: string[];
}
/** `parts` shows how the percentage is made. */
interface Score {
  percent: number;
  parts: { name: string; points: number; max: number }[];
}
export type JobMatch = Match & Score & { job: Job; missingSkills: string[] };
export type JobMatchDetails = Match &
  Score & { missing: { skill: string; courses: Course[] }[] };
export type ResourceMatch = Match & { resource: Resource };

export interface Dashboard {
  profile: User;
  /** All matches, also those that are not in the lists below */
  totals: { jobs: number; resources: number };
  recommendedJobs: JobMatch[];
  recommendedResources: ResourceMatch[];
  /** What the matching jobs ask for and the user does not have yet */
  missingSkills: { skill: string; count: number }[];
}

/** A course from our database that the AI pages link to. */
export type Course = Pick<
  Resource,
  "_id" | "title" | "platform" | "type" | "cost"
>;

export interface RoadmapStop {
  title: string;
  startWeek: number;
  endWeek: number;
  goal: string;
  skills: string[];
  steps: string[];
  project: { title: string; description: string };
  milestone: string;
  courses: Course[];
}

export interface Roadmap {
  targetRole: string;
  months: number;
  hoursPerWeek: number;
  startSkills: string[];
  summary: string;
  stops: RoadmapStop[];
  /** Start applying after this stop (index) */
  applyAfter: number;
  applyAdvice: string;
  jobTitles: string[];
  done: number[];
}

export interface SkillGap {
  targetJob: string;
  summary: string;
  have: { skill: string; use: string }[];
  missing: {
    skill: string;
    priority: "Must have" | "Good to have";
    reason: string;
    firstStep: string;
    courses: Course[];
  }[];
}

export interface BotAnswer {
  reply: string;
  links: { title: string; note: string; path: string }[];
  /** Questions the user may ask next */
  next: string[];
}

export interface CvDraft {
  summary: string;
  projects: string[];
}

export interface CvReport {
  summary: string;
  skills: string[];
  tools: string[];
  roles: { title: string; reason: string }[];
  strengths: string[];
  improvements: { problem: string; fix: string }[];
}

export type ReportKind = "job" | "resource";

/** A reported job or resource, with everything users said about it. */
export interface ReportedItem {
  _id: string;
  kind: ReportKind;
  title: string;
  /** Company or platform */
  from: string;
  url?: string;
  source?: string;
  hidden: boolean;
  lastAt: string;
  reports: { reason: string; note: string }[];
}

export type AdminUser = Pick<
  User,
  | "_id"
  | "fullName"
  | "email"
  | "companyName"
  | "careerTrack"
  | "experienceLevel"
  | "skills"
> & { role: UserRole; createdAt: string };

export interface AdminOverview {
  jobs: { open: number; own: number; hidden: number };
  resources: number;
  users: { total: number; newThisWeek: number; withSkills: number };
  roadmaps: number;
  /** Jobs and resources that users reported */
  reports: number;
  source: { name: string; syncedAt: string | null };
  skills: { name: string; jobs: number; users: number }[];
}

/** The answer for a visitor who tries some skills without an account. */
export interface TryMatch {
  total: number;
  jobs: Pick<JobMatch, "job" | "percent" | "matchedSkills">[];
  nextSkill: { skill: string; count: number } | null;
}

export interface Impact {
  users: {
    total: number;
    analyzed: number;
    checkedCvs: number;
    roadmaps: number;
  };
  suggestions: { total: number; perUser: number; withGoodMatch: number };
  courses: { free: number; bangla: number };
  demand: Count[];
  gaps: Count[];
  tracks: Count[];
  jobTypes: Count[];
  openToAll: { jobs: number; remote: number; forFreshers: number };
}
