import Link from "next/link";
import ProjectImage from "@/components/ProjectImage";
import { FEATURED_IDS } from "@/config/site";
import { getProjectDetail, getProjects } from "@/lib/firestore";
import { firstSentence, formatYear, tidy } from "@/lib/format";
import { localPath, TEXT, type Lang } from "@/lib/i18n";

export default async function FeaturedProjects({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const projects = await getProjects(lang);
  const featured = await Promise.all(
    FEATURED_IDS.flatMap((id) => projects.find((project) => project.id === id) ?? []).map(async (project) => ({
      project,
      detail: await getProjectDetail(project.id, lang),
    })),
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page pb-24 md:pb-36">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8">
        <h2 id="projects-title" className="text-3xl md:text-[2.75rem]">
          {t.featured.title}
        </h2>
        <Link href={localPath(lang, "/project")} className="link inline-flex min-h-11 items-center font-medium">
          {t.featured.all(projects.length)}
        </Link>
      </div>
      <ul>
        {featured.map(({ project, detail }) => {
          const facts = [
            { label: t.project.client, value: project.client },
            { label: t.project.role, value: detail?.role },
            { label: t.project.technology, value: detail?.technologies?.map((item) => tidy(item, lang)).join(", ") },
            { label: t.project.year, value: formatYear(project.year) },
          ].filter((fact) => fact.value);

          return (
            <li key={project.id} className="border-t border-line">
              <Link
                href={localPath(lang, `/project/${project.id}`)}
                className="group grid gap-6 py-10 md:grid-cols-12 md:items-center md:gap-8 md:py-14"
              >
                <div className="md:order-2 md:col-span-7">
                  <ProjectImage
                    src={project.imageUrl}
                    alt={t.project.preview(project.title)}
                    sizes="(max-width: 768px) 100vw, 720px"
                  />
                </div>
                <div className="md:col-span-5 md:pr-8">
                  <h3 className="text-2xl md:text-4xl">{project.title}</h3>
                  <p className="mt-4 text-muted">{firstSentence(project.description)}</p>
                  <dl className="mt-8 grid grid-cols-[6.5rem_1fr] gap-y-2 text-[0.9375rem]">
                    {facts.map((fact) => (
                      <div key={fact.label} className="contents">
                        <dt className="text-muted">{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-8 inline-block font-medium underline decoration-line decoration-1 underline-offset-[0.35em] transition-colors group-hover:decoration-ink">
                    {t.featured.view}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
