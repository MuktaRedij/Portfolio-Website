import { Brain, Code2, Database, Layers } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const highlights = [
  { icon: Brain, label: "AI / ML" },
  { icon: Code2, label: "Full Stack" },
  { icon: Database, label: "Backend Systems" },
  { icon: Layers, label: "Scalable Arch." },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Who I Am" title="About Me" />
        <div className="glass rounded-3xl p-8 md:p-12 space-y-6">
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
            I am a B.Tech Information Technology student passionate about{" "}
            <span className="text-primary">Artificial Intelligence</span>, Full
            Stack Development, scalable backend systems, and intelligent
            software solutions. I enjoy building practical AI-powered
            applications combining modern user experiences with robust
            engineering.
          </p>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            My experience includes recommendation systems, healthcare
            platforms, AI optimization systems, and backend architectures
            using Python, FastAPI, Django, React.js, PostgreSQL, and Machine
            Learning frameworks.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl glass glass-hover"
              >
                <h.icon className="w-6 h-6 text-primary" />
                <span className="text-xs text-muted-foreground">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
