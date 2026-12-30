import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { getResources } from "@/lib/data";
import { getGuides } from "@/lib/guides";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const resources = await getResources();

  return [
    ...["", "/jobs", "/resources", "/about", "/blog"].map((path) => ({
      url: `${SITE_URL}${path}`,
    })),
    ...getGuides("en").map(({ slug }) => ({ url: `${SITE_URL}/blog/${slug}` })),
    ...resources.items.map((item) => ({
      url: `${SITE_URL}/resource/${item._id}`,
    })),
  ];
}
