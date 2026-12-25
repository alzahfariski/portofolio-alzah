"use client";

import Link from "next/link";
import { useState } from "react";
import ProjectImage from "@/components/ProjectImage";
import { formatYear, isOngoing } from "@/lib/format";
import { localPath, TEXT, type Lang } from "@/lib/i18n";
import type { Project } from "@/lib/types";

export type GalleryProject = Pick<Project, "id" | "title" | "imageUrl" | "category" | "client" | "year" | "status">;

export default function ProjectGallery({ lang, projects }: { lang: Lang; projects: GalleryProject[] }) {
  const t = TEXT[lang].projects;
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const categories = [null, ...new Set(projects.flatMap((project) => project.category ?? []))];
  const keyword = query.trim().toLowerCase();
  const visible = projects.filter(
    (project) =>
      (category === null || project.category === category) &&
      `${project.title} ${project.client ?? ""}`.toLowerCase().includes(keyword),
  );
  // Projects still being built come first, then the others by year, newest first; those without a date go last.
  const finished = visible.filter((project) => !isOngoing(project));
  const groups = [
    { title: TEXT[lang].project.ongoing, ongoing: true, items: visible.filter(isOngoing) },
    ...[...new Set(finished.map((project) => formatYear(project.year)))].map((year) => ({
      title: year || t.other,
      ongoing: false,
      items: finished.filter((project) => formatYear(project.year) === year),
    })),
  ].filter((group) => group.items.length > 0);

  return (
    <>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0">
          <div role="group" aria-label={t.category} className="flex w-max rounded-full bg-[#f2f2f7] p-1">
            {categories.map((item) => (
              <button
                key={item ?? "all"}
                type="button"
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
                className="min-h-11 cursor-pointer rounded-full px-4 text-[0.9375rem] font-medium whitespace-nowrap text-muted transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white md:px-5"
              >
                {item ?? t.all}
              </button>
            ))}
          </div>
        </div>
        <div className="relative md:w-80">
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4.5 size-5 -translate-y-1/2 text-muted"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l4.500 4.500" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.placeholder}
            aria-label={t.search}
            className="h-13 w-full rounded-full bg-[#f2f2f7] pr-5 pl-12 text-base placeholder:text-muted"
          />
        </div>
      </div>
      <p role="status" className={visible.length > 0 ? "sr-only" : "py-16 text-lg text-muted"}>
        {visible.length > 0 ? t.count(visible.length) : t.empty}
      </p>
      <div className="mt-14 space-y-20 md:mt-20 md:space-y-32">
        {groups.map(({ title, ongoing, items }) => (
          // The heading stays in view beside its projects.
          <section key={title} aria-label={title} className="grid gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="flex items-baseline justify-between gap-4 lg:sticky lg:top-30 lg:col-span-3 lg:block lg:self-start">
              {ongoing ? (
                <h2 className="text-3xl md:text-[2.75rem]">
                  <span aria-hidden className="mr-3 mb-1 inline-block size-3 rounded-full bg-[#34c759] align-middle" />
                  {title}
                </h2>
              ) : (
                <h2 className="text-4xl tracking-[-0.04em] tabular-nums md:text-6xl">{title}</h2>
              )}
              <p className="shrink-0 text-[0.9375rem] text-muted lg:mt-3">{t.count(items.length)}</p>
            </div>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:col-span-9">
              {items.map((project) => (
                <li key={project.id}>
                  <Link href={localPath(lang, `/project/${project.id}`)} className="group block">
                    <ProjectImage
                      lang={lang}
                      src={project.imageUrl}
                      alt=""
                      preload={projects.indexOf(project) < 3}
                      sizes="(max-width: 768px) 50vw, 300px"
                      className="rounded-2xl md:rounded-3xl"
                    />
                    <h3 className="mt-4 leading-snug tracking-tight decoration-1 underline-offset-[0.3em] group-hover:underline md:mt-5 md:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-muted md:text-[0.9375rem]">
                      {[project.category, project.client].filter(Boolean).join(" · ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
