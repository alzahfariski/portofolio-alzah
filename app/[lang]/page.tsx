import Background from "@/components/Background";
import Contact from "@/components/Contact";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Process from "@/components/Process";

// ISR: the page is regenerated every hour.
export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Process />
      <Background />
      <Contact />
    </>
  );
}
