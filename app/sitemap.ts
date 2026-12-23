import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { getProjects } from "@/lib/firestore";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    { url: SITE.url, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/project`, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map(({ id }) => ({
      url: `${SITE.url}/project/${id}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
