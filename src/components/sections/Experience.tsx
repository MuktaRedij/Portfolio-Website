import { Briefcase } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const jobs = [
  {
    role: "Python Intern",
    company: "UptoSkills",
    period: "March 2026 to June 2026",
    points: [
      "Built FastAPI services with Celery and Redis for asynchronous task processing on a production AI interview platform.",
      "Developed an adaptive interview flow engine with API endpoints, business logic and automated candidate performance analysis.",
    ],
    tags: ["Python", "FastAPI", "Celery", "Redis", "REST APIs"],
  },
  {
    role: "Web & Content Intern",
    company: "Flying Stone Films",
    period: "June 2023",
    points: [
      "Automated web data extraction pipelines in Python, reducing manual research time by about 40%.",
    ],
    tags: ["Python", "Web Data Extraction", "Automation"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Career" title="Experience" />
        <div className="relative">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
          <div className="space-y-8">
            {jobs.map((j) => (
              <div key={j.company} className="relative pl-12">
                <div className="absolute left-4 top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_16px] shadow-primary" />
                <div className="glass glass-hover rounded-2xl p-6 md:p-8">
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20">
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{j.role}</h3>
                        <p className="text-sm text-muted-foreground">{j.company}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                      {j.period}
                    </span>
                  </div>
                  <ul className="space-y-2 pl-2">
                    {j.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px] shadow-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {j.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-foreground/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
