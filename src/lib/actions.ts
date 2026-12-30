"use server";

import { updateTag } from "next/cache";
import { LISTS_TAG } from "./config";

/**
 * Drops the saved lists of jobs and courses, so the next visitor gets fresh ones.
 * It changes no data, so it does no harm if someone else calls it.
 */
export async function refreshLists() {
  updateTag(LISTS_TAG);
}
