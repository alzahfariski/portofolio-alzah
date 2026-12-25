import type { Metadata } from "next";
import ProjectGallery from "@/components/ProjectGallery";
import { SITE } from "@/config/site";
import { getProjects } from "@/lib/firestore";
import { alternates, LOCALE, localPath, TEXT, toLang } from "@/lib/i18n";

export const revalidate = 3600;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const title = TEXT[lang].projects.title;
  const description = TEXT[lang].projects.description(SITE.name, SITE.role);
  return {
    title,
    description,
    alternates: alternates(lang, "/project"),
    openGraph: {
      title,
      description,
      url: localPath(lang, "/project"),
      locale: LOCALE[lang],
      images: ["/og/alzah-fariski-og.png"],
    },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const lang = toLang((await params).lang);
  const projects = await getProjects(lang);

  return (
    <div className="container-page pt-10 pb-24 md:pt-16 md:pb-36">
      <h1 className="text-[clamp(3rem,8vw,7rem)] leading-none tracking-[-0.045em]">{TEXT[lang].projects.title}</h1>
      <p className="mt-5 mb-10 max-w-[32rem] text-lg text-muted md:mt-7 md:mb-14 md:text-xl">{TEXT[lang].projects.lead}</p>
      <ProjectGallery
        lang={lang}
        projects={projects.map(({ id, title, imageUrl, category, client, year, status }) => ({
          id,
          title,
          imageUrl,
          category,
          client,
          year,
          status,
        }))}
      />
    </div>
  );
}
