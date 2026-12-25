import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { getProjects } from "@/lib/firestore";
import { DEFAULT_LANG, LANGS, localPath } from "@/lib/i18n";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects(DEFAULT_LANG);
  const pages = [
    { path: "/", changeFrequency: "monthly" as const, priority: 1 },
    { path: "/project", changeFrequency: "monthly" as const, priority: 0.8 },
    ...projects.map(({ id }) => ({ path: `/project/${id}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
  return pages.flatMap(({ path, ...rest }) => {
    const languages = Object.fromEntries(LANGS.map((lang) => [lang, SITE.url + localPath(lang, path)]));
    return LANGS.map((lang) => ({ url: languages[lang], alternates: { languages }, ...rest }));
  });
}
