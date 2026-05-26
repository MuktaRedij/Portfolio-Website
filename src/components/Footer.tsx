import { Github, Linkedin, Mail, Heart } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/MuktaRedij" },
  { icon: Linkedin, href: "https://linkedin.com/in/mukta-redij" },
  { icon: Mail, href: "mailto:mukta.redij@vit.edu.in" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
          Designed & Developed with{" "}
          <Heart className="w-3.5 h-3.5 text-primary fill-primary" /> by{" "}
          <span className="gradient-text font-semibold">Mukta Redij</span>
        </p>
        <div className="flex items-center gap-3">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-full glass glass-hover flex items-center justify-center"
            >
              <s.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
