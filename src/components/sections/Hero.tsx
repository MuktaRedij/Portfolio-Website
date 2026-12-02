import { Download, FolderGit2, Github, Linkedin, Mail, MapPin } from "lucide-react";
import muktaPhoto from "@/assets/mukta-professional.jpeg";

const socialLinks = [
  { icon: Github, href: "https://github.com/MuktaRedij", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mukta-redij", label: "LinkedIn" },
  { icon: Mail, href: "mailto:redijmukta04@gmail.com", label: "Email" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl grid md:grid-cols-2 gap-16 items-center w-full">
        {/* LEFT — photo */}
        <div className="flex justify-center md:justify-start order-1 md:order-1 animate-[fade-in-up_0.8s_ease-out_forwards]">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/30 via-accent/30 to-primary/30 blur-3xl animate-glow-pulse" />
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full glow-border animate-float overflow-hidden"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <img
                src={muktaPhoto}
                alt="Mukta Redij"
                className="
                  absolute inset-1
                  rounded-full
                  w-[calc(100%-0.5rem)]
                  h-[calc(100%-0.5rem)]
                  object-cover
                  object-top
                  scale-125
                "
              />
            </div>
            <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-primary shadow-[0_0_20px] shadow-primary animate-pulse" />
            <div className="absolute bottom-4 -left-4 w-2 h-2 rounded-full bg-accent shadow-[0_0_20px] shadow-accent animate-pulse" />
          </div>
        </div>

        {/* RIGHT — content */}
        <div className="space-y-6 order-2 md:order-2 animate-[fade-in-up_1s_ease-out_forwards]">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            Mumbai, India
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Mukta <span className="gradient-text">Redij</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-foreground/90">
            Software Developer | Data & AI
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            B.Tech IT student who builds backend services, analytics dashboards and ML-driven
            products, from REST APIs to machine learning models.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-[0_0_30px_oklch(0.65_0.25_290/0.4)] hover:shadow-[0_0_50px_oklch(0.65_0.25_290/0.6)] transition-all hover:scale-[1.03]"
            >
              <FolderGit2 className="w-4 h-4" />
              View Projects
            </a>
            <a
              href="https://drive.google.com/file/d/15eMxEgdpbjqZHuLBNAyHCSpTa23kan4t/view?usp=sharing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass glass-hover text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass glass-hover text-sm font-medium"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </div>
          <div className="flex items-center gap-3 pt-1">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full glass glass-hover text-muted-foreground hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
