import { createFileRoute } from "@tanstack/react-router";
import { Particles } from "@/components/Particles";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mukta Redij — AI & Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Mukta Redij — AI & Full Stack Developer building intelligent systems with Python, FastAPI, React.js, and Machine Learning.",
      },
      { property: "og:title", content: "Mukta Redij — AI & Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Building intelligent AI-powered systems, scalable backend architectures, and modern web applications.",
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
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
