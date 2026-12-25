import Link from "next/link";
import type { CSSProperties } from "react";
import OngoingBadge from "@/components/OngoingBadge";
import ProjectMedia from "@/components/ProjectMedia";
import ProjectStack from "@/components/ProjectStack";
import { getFeaturedProjects, getProjectDetail, getProjects } from "@/lib/firestore";
import { firstSentence, formatYear, isOngoing, tidy } from "@/lib/format";
import { localPath, TEXT, type Lang } from "@/lib/i18n";
import { youtubeId } from "@/lib/youtube";

export default async function FeaturedProjects({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const [projects, highlights] = await Promise.all([getProjects(lang), getFeaturedProjects(lang)]);
  const featured = await Promise.all(
    highlights.map(async (project) => ({ project, detail: await getProjectDetail(project.id, lang) })),
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page pb-24 md:pb-36">
      <h2 id="projects-title" className="pb-6 text-3xl md:pb-10 md:text-[2.75rem]">
        {t.featured.title}
      </h2>
      <ProjectStack>
        {featured.map(({ project, detail }, index) => {
          const technologies = detail?.technologies ?? [];
          const facts = [
            { label: t.project.client, value: project.client },
            { label: t.project.role, value: detail?.role },
          ].filter((fact) => fact.value);

          return (
            <li
              key={project.id}
              style={{ "--index": index, "--count": featured.length } as CSSProperties}
              className="stack-card flex flex-col"
            >
              <div className="group relative isolate flex grow origin-top scale-[calc(1-var(--covered,0)*0.025)] flex-col overflow-hidden rounded-3xl bg-[#f2f2f7] shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_-10px_30px_rgb(0_0_0/0.07)] motion-reduce:scale-100 md:rounded-[1.75rem] lg:grid lg:grid-cols-[5fr_7fr]">
                <div className="min-w-0 lg:order-2 lg:self-center">
                  <ProjectMedia
                    lang={lang}
                    title={project.title}
                    images={[project.imageUrl, ...(detail?.gallery ?? [])]}
                    videoId={youtubeId(detail?.videoUrl)}
                    href={localPath(lang, `/project/${project.id}`)}
                    className="h-[calc(27dvh+1.5rem)] min-h-56 scroll-px-5 px-5 pt-6 md:h-[calc(34dvh+1.5rem)] md:scroll-px-8 md:px-8 md:pt-6 lg:h-[clamp(17rem,calc(100dvh-17rem),31.5rem)] lg:scroll-px-0 lg:pr-6 lg:pl-0"
                    controlsClassName="px-5 md:px-8 lg:pr-6 lg:pl-0"
                  />
                </div>
                <div className="flex grow flex-col items-start p-5 max-md:pt-3 md:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem] text-muted">
                    <p>{[project.category, !isOngoing(project) && formatYear(project.year)].filter(Boolean).join(" · ")}</p>
                    {isOngoing(project) && <OngoingBadge lang={lang} />}
                  </div>
                  <h3 className="mt-2 text-2xl md:text-3xl lg:text-[2.75rem]">
                    {/* The link covers the whole card, except for media with controls. */}
                    <Link href={localPath(lang, `/project/${project.id}`)} className="after:absolute after:inset-0">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 max-w-[36rem] text-muted md:mt-4 md:line-clamp-none">{firstSentence(project.description)}</p>
                  {facts.length > 0 && (
                    <dl className="mt-4 md:mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.9375rem]">
                      {facts.map((fact) => (
                        <div key={fact.label} className="contents">
                          <dt className="text-muted">{fact.label}</dt>
                          <dd>{fact.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {technologies.length > 0 && (
                    <ul className="mt-4 flex md:mt-6 flex-wrap gap-2">
                      {technologies.map((name) => (
                        <li key={name} className="rounded-full bg-white px-3 py-1 text-sm font-medium">
                          {tidy(name, lang)}
                        </li>
                      ))}
                    </ul>
                  )}
                  <span aria-hidden className="mt-auto pt-5 font-medium md:pt-8">
                    <span className="underline decoration-black/20 decoration-1 underline-offset-[0.35em] transition-colors group-hover:decoration-ink">
                      {t.featured.view}
                    </span>
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ProjectStack>
      <div className="mt-8 flex justify-center md:mt-12">
        <Link
          href={localPath(lang, "/project")}
          className="inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-medium text-white transition-colors hover:bg-black/75"
        >
          {t.featured.all(projects.length)}
        </Link>
      </div>
    </section>
  );
}
