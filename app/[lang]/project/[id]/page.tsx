import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExternalLink from "@/components/ExternalLink";
import ProjectImage from "@/components/ProjectImage";
import { SITE } from "@/config/site";
import { getProjectDetail, getProjects } from "@/lib/firestore";
import { firstSentence, formatYear, tidy } from "@/lib/format";
import { alternates, DEFAULT_LANG, LOCALE, localPath, TEXT, toLang } from "@/lib/i18n";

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

export default async function ProjectPage(props: Props) {
  const { lang, project } = await findProject(props);
  const detail = await getProjectDetail(project.id, lang);
  const t = TEXT[lang].project;

  const description = tidy(detail?.fullDescription || project.description || "", lang);
  // Some linkUrl values in Firestore are only placeholder text ("project").
  const link = project.linkUrl?.startsWith("https://") ? project.linkUrl : null;
  const facts = [
    { label: t.client, value: project.client },
    { label: t.role, value: detail?.role },
    { label: t.category, value: project.category },
    { label: t.duration, value: detail?.duration },
    { label: t.year, value: formatYear(project.year) },
    { label: t.technology, value: detail?.technologies?.map((item) => tidy(item, lang)).join(", ") },
  ].filter((fact) => fact.value);

  return (
    <article className="container-page pt-6 pb-24 md:pt-10 md:pb-36">
      <Link
        href={localPath(lang, "/project")}
        className="inline-flex min-h-11 items-center text-[0.9375rem] text-muted transition-colors hover:text-ink"
      >
        ← {t.back}
      </Link>
      <h1 className="mt-6 max-w-5xl text-[clamp(2.375rem,5.6vw,4.75rem)] leading-[1.04] tracking-[-0.04em]">
        {project.title}
      </h1>
      <div className="mx-auto my-10 max-w-3xl md:my-14">
        <ProjectImage
          src={project.imageUrl}
          alt={t.preview(project.title)}
          sizes="(max-width: 768px) 100vw, 768px"
          preload
        />
      </div>
      <div className="grid gap-12 border-t border-ink pt-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <dl className="grid grid-cols-[6.5rem_1fr] gap-y-3 text-[0.9375rem]">
            {facts.map((fact) => (
              <div key={fact.label} className="contents">
                <dt className="text-muted">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          {link && (
            <ExternalLink
              href={link}
              className="mt-8 inline-flex min-h-12 items-center bg-ink px-7 font-medium text-white transition-colors hover:bg-black/75"
            >
              {t.open}
            </ExternalLink>
          )}
        </div>
        <div className="md:col-span-7 md:col-start-6">
          {description && <p className="text-lg whitespace-pre-line md:text-xl md:leading-relaxed">{description}</p>}
          {detail?.features && detail.features.length > 0 && (
            <section className="mt-14">
              <h2 className="text-2xl">{t.features}</h2>
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {detail.features.map((feature) => (
                  <li key={feature} className="border-t border-line py-3">
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
      {detail?.gallery && detail.gallery.length > 0 && (
        <section className="mt-20 md:mt-28">
          <h2 className="text-2xl">{t.gallery}</h2>
          <ul className="mt-8 grid items-start gap-8 sm:grid-cols-2">
            {detail.gallery.map((src, index) => (
              <li key={src} className="border border-line">
                <Image
                  src={src}
                  alt={t.screen(project.title, index + 1)}
                  width={1200}
                  height={800}
                  sizes="(max-width: 640px) 100vw, 600px"
                  className="h-auto w-full"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
