import { GraduationCap } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const items = [
  {
    degree: "B.Tech in Information Technology",
    school: "Vidyalankar Institute of Technology",
    score: "CGPA 9.90",
    period: "2024 to 2027 (Expected)",
    coursework: ["Data Structures", "OOP", "DBMS", "Data Warehousing", "SDLC"],
  },
  {
    degree: "Diploma in Information Technology",
    school: "Vidyalankar Polytechnic",
    score: "90.31%",
    period: "2022 to 2024",
  },
];

export function Education() {
  return (
    <section id="education" className="relative py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Academic Journey" title="Education" />
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
          <div className="space-y-10">
            {items.map((it, i) => (
              <div
                key={it.degree}
                className={`relative flex md:items-center gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px] shadow-primary z-10" />
                <div className="hidden md:block md:w-1/2" />
                <div className="ml-12 md:ml-0 md:w-1/2 glass glass-hover rounded-2xl p-6 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <GraduationCap className="w-6 h-6 text-accent shrink-0" />
                    <span className="text-xs text-muted-foreground">{it.period}</span>
                  </div>
                  <h3 className="text-lg font-semibold">{it.degree}</h3>
                  <p className="text-sm text-muted-foreground">{it.school}</p>
                  <p className="text-sm font-medium text-foreground/90">{it.score}</p>
                  {it.coursework && (
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Coursework: {it.coursework.join(", ")}.
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
