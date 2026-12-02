import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Particles } from "@/components/layout/Particles";
import { About } from "@/components/sections/About";
import { CertificationsAchievements } from "@/components/sections/CertificationsAchievements";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mukta Redij | Software Developer, Data & AI" },
      {
        name: "description",
        content:
          "Portfolio of Mukta Redij, a B.Tech IT student building backend services, analytics dashboards and ML products with Python, FastAPI, React and SQL.",
      },
      { property: "og:title", content: "Mukta Redij | Software Developer, Data & AI" },
      {
        property: "og:description",
        content:
          "Portfolio of Mukta Redij, a B.Tech IT student building backend services, analytics dashboards and ML products with Python, FastAPI, React and SQL.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Particles />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <CertificationsAchievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
