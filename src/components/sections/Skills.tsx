import { BarChart3, Brain, Code2, Database, GitBranch, Layout, Server, Wrench } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const categories = [
  {
    icon: Code2,
    title: "Languages",
    items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C#", "HTML/CSS"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    items: ["REST APIs", "FastAPI", "Django", "Flask", "Celery", "Redis", "Postman"],
  },
  {
    icon: Layout,
    title: "Frontend",
    items: ["React.js", "TypeScript", "Tailwind CSS", "Recharts", "Vite"],
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    items: [
      "Pandas",
      "NumPy",
      "Power BI",
      "Tableau",
      "Databricks",
      "Data Cleaning & Preprocessing",
      "ETL Concepts",
      "Data Modelling (Star Schema)",
      "KPI Dashboards",
    ],
    featuredCount: 3,
  },
  {
    icon: Brain,
    title: "AI / ML",
    items: [
      "Scikit-learn",
      "PyTorch",
      "NLP",
      "Recommendation Systems (TF-IDF, SVD)",
      "Generative AI",
      "LLM Integration",
      "Prompt Engineering",
      "RAG",
      "Vector Databases",
    ],
    featuredCount: 3,
  },
  {
    icon: Database,
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "Supabase", "Data Warehousing"],
  },
  {
    icon: GitBranch,
    title: "DevOps & Testing",
    items: [
      "Git",
      "GitHub",
      "Jenkins",
      "Ansible",
      "Puppet",
      "CI/CD Pipelines",
      "Selenium",
      "AWS",
      "GCP",
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Core Concepts",
    items: ["VS Code", "Jupyter", "Streamlit", "Data Structures", "OOP", "DBMS", "SDLC"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Tech Stack" title="Skills & Tools" />
        <p className="relative -mt-10 mb-10 text-center text-sm text-muted-foreground">
          Tools and technologies I use to build data-driven products.
        </p>
        <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group relative h-full space-y-4 overflow-hidden rounded-2xl glass glass-hover p-6"
            >
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <cat.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">{cat.title}</h3>
              </div>
              <div className="relative flex flex-wrap gap-2">
                {cat.items.map((s, index) => (
                  <span
                    key={s}
                    className={`rounded-full border bg-secondary/50 px-3 py-1.5 text-xs text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow-[0_0_12px_oklch(0.65_0.25_290_/_0.25)] ${
                      index < (cat.featuredCount ?? 0) ? "border-primary/40" : "border-border"
                    }`}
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
