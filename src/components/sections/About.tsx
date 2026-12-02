import { Award, BarChart3, Brain, Briefcase, GitBranch, GraduationCap, Server } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const stats = [
  { icon: GraduationCap, value: "9.90 CGPA", label: "B.Tech IT" },
  { icon: Award, value: "90.31%", label: "in Diploma in IT" },
  { icon: Briefcase, value: "1", label: "production AI platform internship" },
  { icon: Server, value: "5+", label: "projects built" },
];

const strengths = [
  {
    icon: Server,
    title: "Backend & APIs",
    description: "FastAPI, Django, Celery and Redis",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description: "Pandas, SQL, dashboards, KPI reporting",
  },
  {
    icon: Brain,
    title: "AI / ML",
    description: "recommender systems, NLP, LLM integration",
  },
  {
    icon: GitBranch,
    title: "Testing & DevOps",
    description: "Selenium, Jenkins, Ansible, CI/CD",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Who I Am" title="About Me" />
        <div className="glass rounded-3xl p-8 md:p-12 space-y-8">
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
            I'm a B.Tech Information Technology student at Vidyalankar Institute of Technology with
            hands-on experience in Python backend development, REST APIs, data analytics and applied
            AI/ML. I've worked on a production AI interview platform, built dashboards that turn raw
            data into insights, and shipped full-stack projects with testing and CI/CD. I enjoy
            turning messy problems into working products.
          </p>
          <div className="grid grid-cols-2 gap-4 border-t border-border pt-6 md:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl glass glass-hover p-4 text-center"
              >
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-lg font-semibold gradient-text">{value}</span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-6">
            <h3 className="mb-4 text-lg font-semibold">What I'm good at</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {strengths.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex h-full items-start gap-3 rounded-2xl glass p-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h4 className="text-sm font-semibold">{title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
