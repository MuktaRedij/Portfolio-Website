import { Briefcase } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const jobs = [
  {
    role: "Python Intern",
    company: "UptoSkills",
    period: "March 2026 – Present",
    points: [
      "Developed distributed task orchestration modules using FastAPI, Celery, and Redis",
      "Designed adaptive AI interview systems with performance analysis",
    ],
  },
  {
    role: "Web & Content Intern",
    company: "Flying Stone Films",
    period: "June 2023",
    points: ["Automated Python-based web extraction workflows"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Career" title="Experience" />
        <div className="space-y-6">
          {jobs.map((j) => (
            <div key={j.company} className="glass glass-hover rounded-2xl p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{j.role}</h3>
                    <p className="text-sm text-muted-foreground">{j.company}</p>
                  </div>
                </div>
                <span className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground">
                  {j.period}
                </span>
              </div>
              <ul className="space-y-2 pl-2">
                {j.points.map((p) => (
                  <li
                    key={p}
                    className="flex gap-3 text-sm text-foreground/85 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0 shadow-[0_0_10px] shadow-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
