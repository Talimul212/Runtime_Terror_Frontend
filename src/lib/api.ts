import { refreshLists } from "./actions";
import { API_URL } from "./config";
import type {
  ApiResponse,
  AuthResponse,
  BotAnswer,
  CvDraft,
  CvReport,
  Dashboard,
  AdminOverview,
  AdminUser,
  Job,
  ReportedItem,
  ReportKind,
  Impact,
  Resource,
  TryMatch,
  UserRole,
  JobMatchDetails,
  Roadmap,
  SkillGap,
  User,
} from "./types";

/** Calls made from the browser. Server-side reads are in lib/data.ts. */
async function send<T>(
  path: string,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  body?: unknown,
  { login = false } = {},
): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    // The AI answers in the language of the website.
    "Accept-Language": document.documentElement.lang,
  };
  if (login) headers.Authorization = `Bearer ${localStorage.getItem("token")}`;

  const res = await fetch(`${API_URL}/api/v1${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const answer: ApiResponse<T> | null = await res.json().catch(() => null);

  if (login && res.status === 401) {
    // The saved login is too old: start again from the login page.
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    // A full page load also clears the login kept in Redux.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login");
  }
  if (!res.ok || !answer) {
    throw new Error(answer?.message || "Something went wrong");
  }
  return answer;
}

const request = async <T>(...args: Parameters<typeof send>) =>
  (await send<T>(...args)).data;

export const registerUser = (form: {
  fullName: string;
  email: string;
  password: string;
  role: "user" | "company";
  companyName?: string;
  education?: string;
  experienceLevel?: string;
  careerTrack?: string;
}) => request<AuthResponse>("/auth/register", "POST", form);

export const loginUser = (form: { email: string; password: string }) =>
  request<AuthResponse>("/auth/login", "POST", form);

export const updateUser = (fields: Partial<User>) =>
  request<User>("/users/me", "PATCH", fields, { login: true });

export const getDashboard = () =>
  request<Dashboard>("/users/me/dashboard", "GET", undefined, { login: true });

export const getRoadmap = () =>
  request<Roadmap | null>("/roadmap", "GET", undefined, { login: true });

export const createRoadmap = (input: {
  targetRole: string;
  months: number;
  hoursPerWeek: number;
}) => request<Roadmap>("/roadmap", "POST", input, { login: true });

export const saveRoadmapProgress = (done: number[]) =>
  request<{ done: number[] }>(
    "/roadmap/progress",
    "PATCH",
    { done },
    { login: true },
  );

export const analyzeSkillGap = (targetJob: string) =>
  request<SkillGap>("/ai/skill-gap", "POST", { targetJob }, { login: true });

export const analyzeCv = (text: string) =>
  request<CvReport>("/ai/cv", "POST", { text }, { login: true });

export const draftCv = () =>
  request<CvDraft>("/ai/cv-draft", "POST", undefined, { login: true });

export const askCareerBot = (
  messages: { from: "user" | "bot"; text: string }[],
) => request<BotAnswer>("/ai/chat", "POST", { messages }, { login: true });

export const getJobMatch = (jobId: string) =>
  request<JobMatchDetails>(`/users/me/job-match/${jobId}`, "GET", undefined, {
    login: true,
  });

/** Works without an account. */
export const tryMatch = (skills: string[]) =>
  request<TryMatch>("/jobs/match", "POST", { skills });

export const getMe = () =>
  request<User>("/users/me", "GET", undefined, { login: true });

export const sendReport = (report: {
  kind: ReportKind;
  item: string;
  reason: string;
  note: string;
}) => request<null>("/reports", "POST", report, { login: true });

/* Only for admins. The backend checks the role on every call. */

const asAdmin = { login: true };

export const getImpact = () =>
  request<Impact>("/admin/impact", "GET", undefined, asAdmin);

export const getAdminOverview = () =>
  request<AdminOverview>("/admin/overview", "GET", undefined, asAdmin);

/** One page of a list, with the number of all results. */
export const getAdminPage = async <T>(path: string) => {
  const { data, meta } = await send<T[]>(path, "GET", undefined, asAdmin);
  return { items: data, total: meta?.total ?? data.length };
};

/** Shows a change on the public pages at once. If that fails, they follow within minutes. */
const thenRefresh = async <T>(change: Promise<T>) => {
  const result = await change;
  await refreshLists().catch(() => undefined);
  return result;
};

export const syncRealJobs = () =>
  thenRefresh(
    request<{ kept: number; added: number; removed: number }>(
      "/admin/jobs/sync",
      "POST",
      undefined,
      asAdmin,
    ),
  );

export const getAdminJob = (id: string) =>
  request<Job>(`/admin/jobs/${id}`, "GET", undefined, asAdmin);

/** A company gets only its own jobs. */
export const getMyJob = (id: string) =>
  request<Job>(`/jobs/mine/${id}`, "GET", undefined, { login: true });

export const getAdminResource = (id: string) =>
  request<Resource>(`/resources/${id}`, "GET", undefined, asAdmin);

/** Adds an item, or changes it when there is an id. */
export const saveItem = (
  kind: ReportKind,
  id: string | null,
  fields: Record<string, unknown>,
) =>
  thenRefresh(
    id
      ? request<Job | Resource>(`/${kind}s/${id}`, "PATCH", fields, asAdmin)
      : request<Job | Resource>(`/${kind}s`, "POST", fields, asAdmin),
  );

export const deleteItem = (kind: ReportKind, id: string) =>
  thenRefresh(request<null>(`/${kind}s/${id}`, "DELETE", undefined, asAdmin));

export const setUserRole = (id: string, role: UserRole) =>
  request<AdminUser>(`/admin/users/${id}`, "PATCH", { role }, asAdmin);

export const deleteUser = (id: string) =>
  request<null>(`/admin/users/${id}`, "DELETE", undefined, asAdmin);

export const getReports = () =>
  request<ReportedItem[]>("/admin/reports", "GET", undefined, asAdmin);

/** Removes all reports about one job or resource. */
export const solveReports = (itemId: string) =>
  request<null>(`/admin/reports/${itemId}`, "DELETE", undefined, asAdmin);

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong";
