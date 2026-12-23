import type { Metadata } from "next";
import ProjectGallery from "@/components/ProjectGallery";
import { SITE } from "@/config/site";
import { getProjects } from "@/lib/firestore";

export const revalidate = 3600;

const title = "Proyek";
const description = `Kumpulan proyek ${SITE.name}, ${SITE.role}: aplikasi mobile dan web dari perancangan sampai pemeliharaan.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/project" },
  openGraph: { title, description, url: "/project", images: ["/og/alzah-fariski-og.png"] },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="container-page pt-10 pb-24 md:pt-16 md:pb-36">
      <h1 className="mb-12 text-[clamp(2.625rem,6.4vw,5.5rem)] leading-[1.02] tracking-[-0.04em] md:mb-16">Proyek</h1>
      <ProjectGallery
        projects={projects.map(({ id, title, imageUrl, category, client, year }) => ({
          id,
          title,
          imageUrl,
          category,
          client,
          year,
        }))}
      />
    </div>
  );
}
