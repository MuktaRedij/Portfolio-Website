import { useState } from "react";
import { Mail, MapPin, Github, Linkedin, Download, Send } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "mukta.redij@vit.edu.in",
    href: "mailto:mukta.redij@vit.edu.in",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/mukta-redij",
    href: "https://linkedin.com/in/mukta-redij",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/MuktaRedij",
    href: "https://github.com/MuktaRedij",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Mumbai, India",
    href: "#",
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Get In Touch" title="Let's Build Together" />
        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-2 space-y-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 glass glass-hover rounded-2xl p-4"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center shrink-0">
                  <c.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  <p className="text-sm font-medium truncate">{c.value}</p>
                </div>
              </a>
            ))}
            <a
              href="https://drive.google.com/file/d/1xnbklAGqcPoOaU4LS5bzPjF7ZNlVRqlR/view?usp=sharing"
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-[0_0_30px_oklch(0.65_0.25_290/0.4)] hover:shadow-[0_0_50px_oklch(0.65_0.25_290/0.6)] transition-shadow"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setTimeout(() => setSent(false), 3000);
            }}
            className="md:col-span-3 glass rounded-3xl p-6 md:p-8 space-y-4"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <input
                required
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all"
              />
              <input
                required
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all"
              />
            </div>
            <input
              placeholder="Subject"
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all"
            />
            <textarea
              required
              rows={5}
              placeholder="Tell me about the opportunity..."
              className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm transition-all resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium text-sm shadow-[0_0_30px_oklch(0.65_0.25_290/0.4)] hover:shadow-[0_0_50px_oklch(0.65_0.25_290/0.6)] transition-all hover:scale-[1.02]"
            >
              <Send className="w-4 h-4" />
              {sent ? "Message Sent" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
