import {
  Code, Brain, Globe, Database, Wrench,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const categories = [
  { icon: Code, title: "Languages", items: ["Python", "Java", "JavaScript", "SQL"] },
  { icon: Brain, title: "AI / ML", items: ["Scikit-learn", "Pandas", "NumPy", "PyTorch", "TF-IDF", "SVD"] },
  { icon: Globe, title: "Web", items: ["React.js", "FastAPI", "Django", "Flask", "HTML/CSS"] },
  { icon: Database, title: "Databases", items: ["MySQL", "PostgreSQL"] },
  { icon: Wrench, title: "Tools", items: ["Git", "VS Code", "Jupyter", "Streamlit", "Power BI"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Tech Stack" title="Skills & Tools" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group glass glass-hover rounded-2xl p-6 space-y-4 relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <cat.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">{cat.title}</h3>
              </div>
              <div className="relative flex flex-wrap gap-2">
                {cat.items.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 text-xs rounded-full border border-border bg-secondary/50 text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
