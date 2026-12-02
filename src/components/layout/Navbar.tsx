import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    links.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 ${
          scrolled ? "glass rounded-full mx-4 md:mx-auto py-3 px-6" : ""
        }`}
      >
        <a href="#hero" className="font-bold text-lg tracking-tight">
          <span className="gradient-text">MR.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={activeLink === l.href ? "location" : undefined}
              className={`text-sm transition-colors relative group ${
                activeLink === l.href ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-primary to-accent transition-all ${
                  activeLink === l.href ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex text-xs px-4 py-2 rounded-full glass glass-hover"
        >
          Let's Talk
        </a>
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            <span className="block h-px w-6 bg-foreground" />
            <span className="block h-px w-6 bg-foreground" />
            <span className="block h-px w-4 bg-foreground ml-auto" />
          </div>
        </button>
      </nav>
      {open && (
        <div className="md:hidden glass mx-4 mt-2 rounded-2xl p-6 space-y-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => {
                setOpen(false);
                setActiveLink(l.href);
              }}
              aria-current={activeLink === l.href ? "location" : undefined}
              className={`block text-sm ${
                activeLink === l.href ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
