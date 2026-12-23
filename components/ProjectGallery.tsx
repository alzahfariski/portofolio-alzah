"use client";

import Link from "next/link";
import { useState } from "react";
import ProjectImage from "@/components/ProjectImage";
import { formatYear } from "@/lib/format";
import type { Project } from "@/lib/types";

const ALL = "All";

export type GalleryProject = Pick<Project, "id" | "title" | "imageUrl" | "category" | "client" | "year">;

export default function ProjectGallery({ projects }: { projects: GalleryProject[] }) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const categories = [ALL, ...new Set(projects.flatMap((project) => project.category ?? []))];
  const keyword = query.trim().toLowerCase();
  const visible = projects.filter(
    (project) =>
      (category === ALL || project.category === category) &&
      `${project.title} ${project.client ?? ""}`.toLowerCase().includes(keyword),
  );

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-line pb-5 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Category" className="flex flex-wrap gap-x-6">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === category}
              onClick={() => setCategory(item)}
              className="min-h-11 cursor-pointer text-muted decoration-1 underline-offset-[0.4em] transition-colors hover:text-ink aria-pressed:font-medium aria-pressed:text-ink aria-pressed:underline"
            >
              {item}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search name or client"
          aria-label="Search projects"
          className="h-11 w-full border border-line px-4 text-base placeholder:text-muted md:w-72"
        />
      </div>
      <p role="status" className="py-6 text-[0.9375rem] text-muted">
        {visible.length > 0
          ? `${visible.length} ${visible.length === 1 ? "project" : "projects"}`
          : "No matching projects. Try another keyword or category."}
      </p>
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.id}>
            <Link href={`/project/${project.id}`} className="group block">
              <ProjectImage
                src={project.imageUrl}
                alt=""
                preload={index < 3}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              />
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-4 transition-colors group-hover:border-ink">
                <h2 className="text-lg leading-snug tracking-tight">{project.title}</h2>
                <span className="text-[0.9375rem] text-muted tabular-nums">{formatYear(project.year)}</span>
              </div>
              <p className="mt-1 text-[0.9375rem] text-muted">
                {[project.category, project.client].filter(Boolean).join(", ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
