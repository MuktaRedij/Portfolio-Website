import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/MuktaRedij", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/mukta-redij", label: "LinkedIn" },
  { icon: Mail, href: "mailto:redijmukta04@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border py-10 px-6">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center md:text-left">
          <p className="gradient-text font-semibold">Mukta Redij</p>
          <p className="text-sm text-muted-foreground">Built with care in Mumbai.</p>
          <p className="text-xs text-muted-foreground">© 2026 Mukta Redij</p>
        </div>
        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="w-9 h-9 rounded-full glass glass-hover flex items-center justify-center"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
