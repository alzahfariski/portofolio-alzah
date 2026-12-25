import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import ExternalLink from "@/components/ExternalLink";
import OngoingBadge from "@/components/OngoingBadge";
import ProjectImage from "@/components/ProjectImage";
import ProjectVideo from "@/components/ProjectVideo";
import { SITE } from "@/config/site";
import { getProjectDetail, getProjects } from "@/lib/firestore";
import { firstSentence, formatYear, isOngoing, tidy } from "@/lib/format";
import { alternates, DEFAULT_LANG, LOCALE, localPath, TEXT, toLang } from "@/lib/i18n";
import { youtubeId } from "@/lib/youtube";

export const revalidate = 3600;

type Props = { params: Promise<{ lang: string; id: string }> };

export async function generateStaticParams() {
  return (await getProjects(DEFAULT_LANG)).map(({ id }) => ({ id }));
}

async function findProject({ params }: Props) {
  const { lang: value, id } = await params;
  const lang = toLang(value);
  const project = (await getProjects(lang)).find((item) => item.id === id) ?? notFound();
  return { lang, project };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, project } = await findProject(props);
  const description = firstSentence(project.description) || TEXT[lang].project.description(project.title, SITE.name);
  const path = `/project/${project.id}`;
  return {
    title: project.title,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      title: project.title,
      description,
      url: localPath(lang, path),
      locale: LOCALE[lang],
      images: ["/og/alzah-fariski-og.png"],
    },
  };
}

const BUTTON = "inline-flex min-h-13 items-center rounded-full px-7 font-medium transition-colors";

// The title stays in view beside its content, like on the home page.
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${id}-title`} className="grid gap-6 md:grid-cols-12 md:gap-8">
      <h2 id={`${id}-title`} className="text-3xl md:sticky md:top-30 md:col-span-4 md:self-start md:text-[2.75rem]">
        {title}
      </h2>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export default async function ProjectPage(props: Props) {
  const { lang, project } = await findProject(props);
  const [detail, projects] = await Promise.all([getProjectDetail(project.id, lang), getProjects(lang)]);
  const t = TEXT[lang].project;

  const lead = tidy(firstSentence(project.description), lang);
  const about = tidy(detail?.fullDescription || project.description || "", lang);
  // Some linkUrl values in Firestore are only placeholder text ("project").
  const link = project.linkUrl?.startsWith("https://") ? project.linkUrl : null;
  const videoId = youtubeId(detail?.videoUrl);
  const gallery = detail?.gallery ?? [];
  const features = detail?.features ?? [];
  const technologies = detail?.technologies ?? [];
  const next = projects[(projects.findIndex(({ id }) => id === project.id) + 1) % projects.length];
  const ongoing = isOngoing(project);
  const facts = [
    { label: t.client, value: project.client },
    { label: t.role, value: detail?.role },
    { label: t.duration, value: detail?.duration },
    { label: ongoing ? t.started : t.year, value: formatYear(project.year) },
  ].filter((fact) => fact.value);

  return (
    <article className="container-page pt-6 pb-24 md:pt-10 md:pb-36">
      <Link
        href={localPath(lang, "/project")}
        className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted transition-colors hover:text-ink"
      >
        ← {t.back}
      </Link>
      <header className="mt-6 grid gap-10 md:mt-8 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-7 lg:pr-10">
          <div className="flex flex-wrap items-center gap-3 text-muted">
            {project.category && <p>{project.category}</p>}
            {ongoing && <OngoingBadge lang={lang} />}
          </div>
          <h1 className="mt-4 text-[clamp(2.625rem,5.8vw,5rem)] leading-[1.02] tracking-[-0.045em]">{project.title}</h1>
          {lead && <p className="mt-6 max-w-[36rem] text-lg text-muted md:mt-8 md:text-xl md:leading-relaxed">{lead}</p>}
          {ongoing && (
            <p className="mt-6 max-w-[36rem] border-l-2 border-[#34c759] pl-4 text-[0.9375rem] leading-relaxed">{t.ongoingNote}</p>
          )}
          {technologies.length > 0 && (
            <ul aria-label={t.technology} className="mt-6 flex flex-wrap gap-2 md:mt-8">
              {technologies.map((name) => (
                <li key={name} className="rounded-full bg-[#f2f2f7] px-3.5 py-1.5 text-sm font-medium">
                  {tidy(name, lang)}
                </li>
              ))}
            </ul>
          )}
          {(link || videoId) && (
            <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
              {link && (
                <ExternalLink href={link} className={`${BUTTON} bg-ink text-white hover:bg-black/75`}>
                  {t.open}
                </ExternalLink>
              )}
              {videoId && (
                <a href="#video" className={`${BUTTON} bg-[#f2f2f7] hover:bg-[#e5e5ea]`}>
                  {t.watch}
                </a>
              )}
            </div>
          )}
        </div>
        <div className="lg:col-span-5">
          <ProjectImage
            lang={lang}
            src={project.imageUrl}
            alt={t.preview(project.title)}
            sizes="(max-width: 1024px) 100vw, 480px"
            preload
            className="mx-auto max-w-[34rem] rounded-3xl md:rounded-[2rem]"
          />
        </div>
      </header>
      {facts.length > 0 && (
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-line py-8 md:mt-20 md:auto-cols-fr md:grid-flow-col md:grid-cols-none md:py-10">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-[0.9375rem] text-muted">{fact.label}</dt>
              <dd className="mt-1.5 leading-snug font-medium md:text-lg">{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-20 space-y-20 md:mt-32 md:space-y-36">
        {videoId && (
          <section id="video" aria-labelledby="video-title">
            <h2 id="video-title" className="mb-6 text-3xl md:mb-10 md:text-[2.75rem]">
              {t.video}
            </h2>
            <ProjectVideo
              lang={lang}
              title={project.title}
              videoId={videoId}
              sizes="(max-width: 1280px) 100vw, 1184px"
              className="rounded-3xl md:rounded-[2rem]"
            />
          </section>
        )}
        {about && about !== lead && (
          <Section id="about" title={t.about}>
            <p className="text-lg whitespace-pre-line md:text-[1.375rem] md:leading-[1.6]">{about}</p>
          </Section>
        )}
        {features.length > 0 && (
          <Section id="features" title={ongoing ? t.plannedFeatures : t.features}>
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="border-t border-line py-4 md:py-5 md:text-lg">
                  {feature}
                </li>
              ))}
            </ul>
          </Section>
        )}
        {gallery.length > 0 && (
          <section aria-labelledby="gallery-title">
            <h2 id="gallery-title" className="mb-6 text-3xl md:mb-10 md:text-[2.75rem]">
              {t.gallery}
            </h2>
            <ul className={`grid gap-3 sm:grid-cols-2 md:gap-6 ${gallery.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
              {gallery.map((src, index) => (
                <li key={src}>
                  <ProjectImage
                    lang={lang}
                    src={src}
                    alt={t.screen(project.title, index + 2)}
                    sizes="(max-width: 640px) 100vw, 580px"
                    className="rounded-3xl md:rounded-[2rem]"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}
        {next.id !== project.id && (
          <Link
            href={localPath(lang, `/project/${next.id}`)}
            className="group grid grid-cols-[1fr_6rem] items-center gap-6 rounded-3xl bg-[#f2f2f7] p-6 md:grid-cols-[1fr_12rem] md:rounded-[2rem] md:p-10"
          >
            <span>
              <span className="text-[0.9375rem] text-muted">{t.next}</span>
              <span className="mt-2 block text-2xl leading-tight font-medium tracking-[-0.03em] text-balance decoration-1 underline-offset-[0.2em] group-hover:underline md:text-5xl">
                {next.title}
              </span>
            </span>
            <ProjectImage lang={lang} src={next.imageUrl} alt="" sizes="200px" className="rounded-2xl bg-white" />
          </Link>
        )}
      </div>
    </article>
  );
}
