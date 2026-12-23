import Background from "@/components/Background";
import Contact from "@/components/Contact";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import { toLang } from "@/lib/i18n";

// ISR: the page is regenerated every hour.
export const revalidate = 3600;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = toLang((await params).lang);

  return (
    <>
      <Hero lang={lang} />
      <FeaturedProjects lang={lang} />
      <Process lang={lang} />
      <Background lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
