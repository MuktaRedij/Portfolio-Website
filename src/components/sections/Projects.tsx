import { useEffect, useState, useRef } from "react";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  ExternalLink,
  Film,
  Github,
  HeartPulse,
  Layers,
  Sparkles,
  Target,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

type Project = {
  icon: typeof Film;
  title: string;
  subtitle?: string;
  date?: string;
  short: string;
  detailed?: string;
  problem?: string;
  features?: string[];
  stack: string[];
  architecture?: string[];
  outcomes?: string[];
  learnings?: string[];
  github: string;
  liveDemo?: string;
  detailNote?: string;
  featured?: boolean;
  dashboardPreview?: boolean;
  gradient: string;
};

const projects: Project[] = [
  {
    icon: BarChart3,
    title: "RetailPulse",
    subtitle: "Retail Analytics & Data Platform",
    date: "November 2026",
    short:
      "A full-stack retail analytics and data engineering platform covering sales, customer and product analytics, with pipeline monitoring, data quality, lineage and a natural-language query interface.",
    features: [
      "KPI dashboards for sales, customer and product analytics: revenue, orders, average order value, retention rate, repeat customers, customer lifetime value and segments",
      "Region, category and date-range filters, with revenue trends and breakdowns by category, region and payment method",
      "Star schema data model (fact orders with customer, product, date and payment dimensions)",
      "Pipeline monitoring, data quality scoring and end-to-end data lineage views",
      "Natural-language question interface that shows the generated SQL, the result table and a plain-English explanation",
      "CSV export of reports",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Supabase (PostgreSQL)",
    ],
    github: "https://github.com/MuktaRedij/Retailpulse-Data-Platform",
    liveDemo: "https://retailpulse-data-pla-0j9u.bolt.host/",
    detailNote: "Built on a seeded demo retail dataset to showcase the analytics workflow.",
    featured: true,
    dashboardPreview: true,
    gradient: "from-purple-500/25 to-blue-500/10",
  },
  {
    icon: Zap,
    title: "EcoHome Optimizer – AI Smart Energy System",
    short:
      "Built an AI-based optimization system for intelligent appliance scheduling and energy efficiency.",
    detailed:
      "EcoHome Optimizer is an AI-powered smart energy management platform designed to optimize household electricity usage using Fuzzy Logic and Genetic Algorithms. The system intelligently schedules appliance usage to reduce electricity costs, minimize CO₂ emissions, and balance energy loads efficiently.",
    problem:
      "Households waste significant energy due to inefficient appliance scheduling and lack of intelligent decision-making, leading to high bills and avoidable CO₂ emissions.",
    features: [
      "AI-powered appliance scheduling",
      "Fuzzy Logic decision system",
      "Genetic Algorithm optimization",
      "Real-time energy analytics dashboard",
      "Heatmaps and visualization",
      "Explainable AI-based recommendations",
      "Energy efficiency monitoring",
    ],
    stack: ["Python", "FastAPI", "React.js", "Fuzzy Logic", "Genetic Algorithms", "PostgreSQL"],
    architecture: [
      "Frontend built with React.js",
      "Backend APIs using FastAPI",
      "Optimization engine using Genetic Algorithms",
      "Decision-making system using Fuzzy Logic",
    ],
    outcomes: [
      "Reduced simulated electricity costs",
      "Improved energy load balancing",
      "Built scalable AI optimization architecture",
    ],
    learnings: [
      "Designing explainable AI systems",
      "Combining heuristic and evolutionary algorithms",
      "Building production-grade FastAPI services",
    ],
    github: "https://github.com/MuktaRedij/EcoHome-Optimizer",
    gradient: "from-indigo-500/25 to-purple-500/10",
  },
  {
    icon: HeartPulse,
    title: "MediFlow – Hospital Management Platform",
    short:
      "Developed a scalable hospital management platform with appointment scheduling and role-based access control.",
    detailed:
      "MediFlow is a full-stack hospital workflow and appointment management platform designed to streamline healthcare operations. The system supports appointment scheduling, notifications, role-based access control, and Google Calendar synchronization for efficient workflow management.",
    problem:
      "Hospitals struggle with fragmented scheduling, manual workflows, and weak access control, slowing down patient care and creating operational bottlenecks.",
    features: [
      "Multi-role user authentication",
      "Appointment scheduling",
      "Google Calendar integration",
      "Notification system",
      "Role-based access control",
      "Secure backend APIs",
      "Scalable healthcare workflow management",
    ],
    stack: ["Python", "Django", "PostgreSQL", "JavaScript", "Serverless Framework"],
    architecture: [
      "Frontend integrated with Django templates",
      "Backend powered by Django REST architecture",
      "Database managed using PostgreSQL",
      "Serverless deployment for scalability",
    ],
    outcomes: [
      "Improved workflow efficiency",
      "Enhanced healthcare scheduling management",
      "Implemented secure RBAC architecture",
    ],
    learnings: [
      "Designing secure multi-role auth systems",
      "Integrating third-party calendar APIs",
      "Scaling Django apps with serverless infra",
    ],
    github: "https://github.com/MuktaRedij/MediFlow-Hospital-Management-Platform",
    gradient: "from-blue-500/25 to-cyan-500/10",
  },
  {
    icon: Film,
    title: "Hybrid Movie Recommendation System",
    short:
      "Built a hybrid recommendation engine using TF-IDF and SVD for personalized movie recommendations.",
    detailed:
      "Developed a machine learning-based recommendation engine combining content-based filtering and collaborative filtering techniques. The system generates personalized movie recommendations using TF-IDF vectorization and Singular Value Decomposition (SVD).",
    problem:
      "Single-strategy recommenders fail to balance personalization and discovery — content-only models feel repetitive, collaborative-only models suffer from cold-start.",
    features: [
      "Personalized recommendation engine",
      "Hybrid recommendation model",
      "TF-IDF vectorization",
      "Collaborative filtering using SVD",
      "Interactive Streamlit UI",
      "Real-time recommendation generation",
      "Movie similarity analysis",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "Streamlit", "MySQL"],
    architecture: [
      "Machine learning pipeline built in Python",
      "TF-IDF vectorization for content similarity",
      "SVD model for collaborative filtering",
      "Frontend visualization using Streamlit",
    ],
    outcomes: [
      "Achieved ~85% recommendation match accuracy",
      "Processed over 5,000+ movie entries",
      "Built real-time recommendation interface",
    ],
    learnings: [
      "Blending content + collaborative models",
      "Dimensionality reduction with SVD",
      "Rapid ML prototyping with Streamlit",
    ],
    github: "https://github.com/MuktaRedij/Hybrid-Movie-Recommendation-System",
    gradient: "from-purple-500/25 to-pink-500/10",
  },
  {
    icon: Sparkles,
    title: "Visual Patterns Studio",
    short:
      "Built a GPU-accelerated creative graphics studio featuring fractals, kaleidoscope visuals, fireworks simulation, mandala art, and interactive drawing tools using Python, Pygame, and ModernGL.",
    detailed:
      "Developed a GPU-accelerated visual graphics platform using Python, Pygame, and ModernGL featuring fractal rendering, kaleidoscope animations, fireworks simulation, mandala art generation, and an interactive drawing board.",
    problem:
      "Creative graphics applications require high-performance rendering to handle complex visual computations like fractal generation, real-time kaleidoscope effects, and particle simulations efficiently.",
    features: [
      "Interactive drawing board with brush, shapes, fill, undo/redo, and save functionality",
      "Mandelbrot fractal rendering with GPU acceleration and dynamic coloring",
      "Real-time kaleidoscope visualizer with OpenGL shader effects",
      "Mandala/Rangoli art generator with animated symmetry patterns",
      "Particle-based fireworks physics engine with sound effects",
      "Interactive zooming, panning, animation controls, and palette generation",
    ],
    stack: ["Python", "Pygame", "ModernGL", "OpenGL Shaders", "NumPy", "Procedural Graphics"],
    architecture: [
      "Implemented OpenGL shader-based rendering using ModernGL",
      "Used procedural graphics and mathematical symmetry algorithms",
      "Designed real-time rendering pipelines for smooth visual performance",
      "Built modular graphics systems with event-driven interactions",
    ],
    outcomes: [
      "Created a fully-functional GPU-accelerated graphics platform",
      "Achieved real-time rendering of complex mathematical visualizations",
      "Built comprehensive drawing and art generation toolset",
    ],
    learnings: [
      "OpenGL shader programming and GPU optimization",
      "Procedural graphics and mathematical visualization",
      "Real-time rendering pipeline architecture",
      "Integrating physics engines with graphics rendering",
    ],
    github: "https://github.com/MuktaRedij/Visual-Patterns-Studio",
    gradient: "from-violet-500/25 to-blue-500/10",
  },
];

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const maxIndex = Math.max(0, projects.length - cardsPerView);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft") setCurrentIndex((index) => Math.max(0, index - 1));
      if (e.key === "ArrowRight") setCurrentIndex((index) => Math.min(maxIndex, index + 1));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, maxIndex]);

  // Update cards per view based on screen size
  useEffect(() => {
    const handleResize = () => {
      const visibleCards = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
      setCardsPerView(visibleCards);
      setCurrentIndex((index) => Math.min(index, Math.max(0, projects.length - visibleCards)));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.changedTouches.length > 0) {
      touchEndX.current = e.changedTouches[0].clientX;
      const diff = touchStartX.current - touchEndX.current;
      if (diff > 50) handleNext();
      if (diff < -50) handlePrev();
    }
  };

  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Selected Work" title="Featured Projects" />

        <div className="relative px-4">
          {/* Carousel Container */}
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex w-full gap-6 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(calc(-${(currentIndex * 100) / cardsPerView}% - ${(currentIndex * 24) / cardsPerView}px))`,
              }}
            >
              {projects.map((p) => {
                return (
                  <article
                    key={p.title}
                    className="group relative rounded-3xl overflow-hidden flex flex-col transition-all duration-500 shrink-0 border border-white/10 backdrop-blur-xl bg-background/35 hover:-translate-y-1 hover:border-primary/30"
                    style={{
                      flex: `0 0 calc((100% - ${(cardsPerView - 1) * 24}px) / ${cardsPerView})`,
                    }}
                  >
                    {/* animated gradient border */}
                    <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-10 group-hover:opacity-50 transition-opacity duration-500 bg-[conic-gradient(from_0deg,oklch(0.65_0.25_290/0.6),oklch(0.7_0.2_240/0.6),oklch(0.65_0.25_290/0.6))] [mask:linear-gradient(#000,#000)_content-box,linear-gradient(#000,#000)] [mask-composite:exclude] p-px" />
                    <div
                      className={`relative h-44 shrink-0 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}
                    >
                      {p.dashboardPreview ? (
                        <RetailPulsePreview />
                      ) : (
                        <>
                          <div className="absolute inset-0 grid-bg opacity-20" />
                          <p.icon className="w-16 h-16 text-foreground/80 relative z-10 group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-20" />
                        </>
                      )}
                      {p.featured && (
                        <span className="absolute left-4 top-4 z-20 rounded-full border border-primary/30 bg-background/80 px-2.5 py-1 text-[10px] font-medium text-foreground backdrop-blur-sm">
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex-1 min-h-0 flex flex-col space-y-4">
                      <div className="min-h-[76px]">
                        <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                        {p.subtitle && (
                          <p className="mt-1 text-sm text-muted-foreground">{p.subtitle}</p>
                        )}
                        {p.date && (
                          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5" />
                            {p.date}
                          </p>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                        {p.short}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.stack.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-[11px] rounded-md bg-secondary text-muted-foreground border border-border transition-all hover:border-primary/50 hover:text-foreground hover:-translate-y-0.5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {p.liveDemo && (
                          <a
                            href={p.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-medium hover:shadow-[0_0_16px_oklch(0.65_0.25_290/0.4)] transition-all hover:scale-[1.01]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live Demo
                          </a>
                        )}
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border hover:border-primary/50 hover:bg-secondary/50 text-xs font-medium transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                        {p.liveDemo && (
                          <button
                            onClick={() => setActive(p)}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border hover:border-primary/50 hover:bg-secondary/50 text-xs font-medium transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </button>
                        )}
                        {!p.liveDemo && (
                          <button
                            onClick={() => setActive(p)}
                            className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-border hover:border-primary/50 hover:bg-secondary/50 text-xs font-medium transition-all"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Details
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 p-2.5 rounded-full bg-background/40 backdrop-blur-md transition-all duration-300 hover:bg-background/60 hover:shadow-[0_0_12px_oklch(0.65_0.25_290/0.3)] hover:scale-105 disabled:opacity-20 disabled:cursor-not-allowed border border-white/5 hover:border-primary/20"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 p-2.5 rounded-full bg-background/40 backdrop-blur-md transition-all duration-300 hover:bg-background/60 hover:shadow-[0_0_12px_oklch(0.65_0.25_290/0.3)] hover:scale-105 disabled:opacity-20 disabled:cursor-not-allowed border border-white/5 hover:border-primary/20"
            aria-label="Next project"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex
                    ? "w-6 bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_oklch(0.65_0.25_290/0.35)]"
                    : "w-2 bg-secondary hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-[fade-in_0.25s_ease-out]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass border border-primary/20 shadow-[0_0_80px_-20px_oklch(0.65_0.25_290/0.7)] animate-[scale-in_0.3s_ease-out]"
      >
        {/* glow */}
        <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 opacity-50 blur-2xl -z-10" />

        <div
          className={`relative h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden rounded-t-3xl`}
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <project.icon className="w-14 h-14 text-foreground/90 relative z-10" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full glass glass-hover flex items-center justify-center"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-7">
          <header className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-bold gradient-text">{project.title}</h3>
            {project.subtitle && (
              <p className="text-sm font-medium text-foreground/80">{project.subtitle}</p>
            )}
            {project.date && (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" />
                {project.date}
              </p>
            )}
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {project.detailed ?? project.short}
            </p>
          </header>

          {project.problem && (
            <Block icon={Target} title="Problem Statement">
              <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
            </Block>
          )}

          {project.features && (
            <Block icon={Sparkles} title="Key Features">
              <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {project.detailNote && (
                <p className="mt-3 text-xs text-muted-foreground">{project.detailNote}</p>
              )}
            </Block>
          )}

          <Block icon={Cpu} title="Tech Stack">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-md bg-gradient-to-br from-primary/15 to-accent/15 border border-primary/30 text-foreground transition-all hover:border-primary hover:-translate-y-0.5 hover:shadow-[0_0_15px_oklch(0.65_0.25_290/0.5)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </Block>

          {project.architecture && (
            <Block icon={Layers} title="Architecture Overview">
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {project.architecture.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="text-accent mt-1">▸</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {project.outcomes && (
            <Block icon={Trophy} title="Key Outcomes">
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {project.outcomes.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="text-primary mt-1">▸</span>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {project.learnings && (
            <Block icon={BookOpen} title="Learning Highlights">
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {project.learnings.map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="text-accent mt-1">▸</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <div className="flex flex-wrap gap-3">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-[0_0_30px_oklch(0.65_0.25_290/0.5)] hover:shadow-[0_0_50px_oklch(0.65_0.25_290/0.7)] transition-all hover:scale-[1.02]"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-[0_0_30px_oklch(0.65_0.25_290/0.5)] hover:shadow-[0_0_50px_oklch(0.65_0.25_290/0.7)] transition-all hover:scale-[1.02]"
            >
              <Github className="w-4 h-4" />
              View GitHub Repository
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function RetailPulsePreview() {
  return (
    <svg
      viewBox="0 0 640 320"
      role="img"
      aria-label="RetailPulse retail analytics dashboard preview"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    >
      <defs>
        <linearGradient id="retailpulse-background" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#111827" />
          <stop offset="100%" stopColor="#1f1538" />
        </linearGradient>
        <linearGradient id="retailpulse-accent" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect width="640" height="320" fill="url(#retailpulse-background)" />
      <rect
        x="18"
        y="18"
        width="604"
        height="284"
        rx="14"
        fill="#171827"
        stroke="#ffffff"
        strokeOpacity=".12"
      />
      <rect x="18" y="18" width="126" height="284" rx="14" fill="#11121f" />
      <path d="M144 18v284" stroke="#ffffff" strokeOpacity=".1" />
      <circle cx="43" cy="45" r="11" fill="url(#retailpulse-accent)" />
      <path d="M38 45h10M43 40v10" stroke="#fff" strokeWidth="1.5" />
      <text x="61" y="49" fill="#f3f4f6" fontSize="12" fontWeight="600">
        RetailPulse
      </text>
      <rect x="31" y="74" width="98" height="26" rx="7" fill="#a855f7" fillOpacity=".2" />
      <rect x="41" y="84" width="8" height="7" rx="2" fill="#c084fc" />
      <rect x="56" y="84" width="52" height="7" rx="3" fill="#e9d5ff" fillOpacity=".8" />
      <rect x="41" y="116" width="10" height="8" rx="2" fill="#73758a" />
      <rect x="59" y="117" width="46" height="6" rx="3" fill="#73758a" fillOpacity=".65" />
      <rect x="41" y="143" width="10" height="8" rx="2" fill="#73758a" />
      <rect x="59" y="144" width="56" height="6" rx="3" fill="#73758a" fillOpacity=".65" />
      <rect x="41" y="170" width="10" height="8" rx="2" fill="#73758a" />
      <rect x="59" y="171" width="43" height="6" rx="3" fill="#73758a" fillOpacity=".65" />
      <text x="163" y="51" fill="#f3f4f6" fontSize="16" fontWeight="600">
        Retail analytics overview
      </text>
      <rect x="163" y="66" width="110" height="5" rx="2.5" fill="#a1a1aa" fillOpacity=".55" />
      <rect
        x="510"
        y="35"
        width="91"
        height="24"
        rx="7"
        fill="#ffffff"
        fillOpacity=".06"
        stroke="#ffffff"
        strokeOpacity=".12"
      />
      <rect x="523" y="44" width="62" height="6" rx="3" fill="#d4d4d8" fillOpacity=".65" />
      <g fill="#202132" stroke="#ffffff" strokeOpacity=".1">
        <rect x="163" y="88" width="132" height="62" rx="9" />
        <rect x="305" y="88" width="132" height="62" rx="9" />
        <rect x="447" y="88" width="154" height="62" rx="9" />
        <rect x="163" y="163" width="276" height="119" rx="9" />
        <rect x="449" y="163" width="152" height="119" rx="9" />
      </g>
      <text x="176" y="108" fill="#a1a1aa" fontSize="9">
        Revenue
      </text>
      <text x="318" y="108" fill="#a1a1aa" fontSize="9">
        Orders
      </text>
      <text x="460" y="108" fill="#a1a1aa" fontSize="9">
        Retention rate
      </text>
      <rect x="176" y="119" width="55" height="12" rx="4" fill="#e4e4e7" fillOpacity=".82" />
      <rect x="318" y="119" width="48" height="12" rx="4" fill="#e4e4e7" fillOpacity=".82" />
      <rect x="460" y="119" width="63" height="12" rx="4" fill="#e4e4e7" fillOpacity=".82" />
      <text x="177" y="181" fill="#e4e4e7" fontSize="9" fontWeight="600">
        Revenue trends
      </text>
      <path d="M178 253h246M178 229h246M178 205h246" stroke="#ffffff" strokeOpacity=".07" />
      <path
        d="M182 242c22-20 36-9 57-23s35 4 54-13 34 8 56-10 42 6 73-14"
        fill="none"
        stroke="url(#retailpulse-accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M467 253h117M467 229h117M467 205h117" stroke="#ffffff" strokeOpacity=".07" />
      <rect x="474" y="231" width="12" height="22" rx="3" fill="#a855f7" fillOpacity=".85" />
      <rect x="493" y="216" width="12" height="37" rx="3" fill="#8b5cf6" fillOpacity=".78" />
      <rect x="512" y="224" width="12" height="29" rx="3" fill="#7c3aed" fillOpacity=".82" />
      <rect x="531" y="198" width="12" height="55" rx="3" fill="#6366f1" fillOpacity=".8" />
      <rect x="550" y="209" width="12" height="44" rx="3" fill="#8b5cf6" fillOpacity=".72" />
      <rect x="569" y="191" width="12" height="62" rx="3" fill="#a855f7" fillOpacity=".82" />
    </svg>
  );
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Sparkles;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2.5">
      <h4 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground/90">
        <Icon className="w-4 h-4 text-primary" />
        {title}
      </h4>
      {children}
    </section>
  );
}
