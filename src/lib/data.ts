import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { API_URL, LISTS_TAG } from "./config";
import type { ApiResponse, Job, JobSummary, Resource, TryMatch } from "./types";

export interface ListResult<T> {
  items: T[];
  /** All results, also those on other pages */
  total: number;
  error: string | null;
}

/** Answers are kept for 60 seconds, so the backend is not called on every visit.
 * A change by an admin drops them at once. */
const read = (path: string) =>
  fetch(`${API_URL}/api/v1${path}`, {
    next: { revalidate: 60, tags: [LISTS_TAG] },
    signal: AbortSignal.timeout(8000),
  });

async function getList<T>(path: string, name: string): Promise<ListResult<T>> {
  // Read when a visitor comes, not at build time, so a build works without the backend.
  await connection();
  try {
    const res = await read(path);
    if (!res.ok) throw new Error(`status ${res.status}`);
    const { data, meta }: ApiResponse<T[]> = await res.json();
    return { items: data, total: meta?.total ?? data.length, error: null };
  } catch (error) {
    console.error(`Could not load ${name}:`, error);
    return { items: [], total: 0, error: `Failed to fetch ${name}` };
  }
}

async function getOne<T>(path: string, id: string): Promise<T | null> {
  // Anything that is not a MongoDB id cannot exist.
  if (!/^[a-f\d]{24}$/i.test(id)) return null;
  await connection();
  const res = await read(`${path}/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Backend answered ${res.status} for ${path}`);
  const { data }: ApiResponse<T> = await res.json();
  return data;
}

/** Values from the address bar that the backend understands. */
export type Filters = Record<string, string>;
type SearchParams = Record<string, string | string[] | undefined>;

export const pickFilters = (params: SearchParams, allowed: string[]): Filters =>
  Object.fromEntries(
    allowed.flatMap((key) => {
      const value = params[key];
      return typeof value === "string" && value.trim()
        ? [[key, value.trim()]]
        : [];
    }),
  );

const withFilters = (path: string, filters: Filters) => {
  const query = new URLSearchParams(filters).toString();
  return query ? `${path}?${query}` : path;
};

export const searchJobs = (filters: Filters) =>
  getList<Job>(withFilters("/jobs", filters), "jobs");
export const searchResources = (filters: Filters) =>
  getList<Resource>(withFilters("/resources", filters), "resources");

// cache(): the page and its metadata share one request.
const NO_JOBS: JobSummary = {
  total: 0,
  companies: 0,
  categories: [],
  locations: [],
  skills: [],
};
export const getJobSummary = cache(async (): Promise<JobSummary> => {
  await connection();
  try {
    const res = await read("/jobs/summary");
    if (!res.ok) throw new Error(`status ${res.status}`);
    return ((await res.json()) as ApiResponse<JobSummary>).data;
  } catch (error) {
    console.error("Could not load the job summary:", error);
    return NO_JOBS;
  }
});
export const getResources = cache(() =>
  getList<Resource>("/resources", "resources"),
);
export const getJob = cache((id: string) => getOne<Job>("/jobs", id));
export const getResource = cache((id: string) =>
  getOne<Resource>("/resources", id),
);

/** The matches that the skill picker on the home page starts with. */
export const getStartMatches = async (skills: string[]) => {
  if (skills.length === 0) return null;
  try {
    const res = await fetch(`${API_URL}/api/v1/jobs/match`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills }),
      next: { revalidate: 60, tags: [LISTS_TAG] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return ((await res.json()) as ApiResponse<TryMatch>).data;
  } catch (error) {
    console.error("Could not load the first matches:", error);
    return null;
  }
};
