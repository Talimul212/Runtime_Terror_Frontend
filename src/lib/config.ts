const trimSlash = (url: string) => url.replace(/\/+$/, "");

/** Address of the Express backend. */
export const API_URL = trimSlash(
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
);

/** Public address of this website, used for SEO links. */
export const SITE_URL = trimSlash(
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
);

/** Name of the saved answers about jobs and courses (see lib/actions.ts). */
export const LISTS_TAG = "lists";
