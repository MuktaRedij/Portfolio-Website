import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: "redijmukta04@gmail.com",
    href: "mailto:redijmukta04@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9969193339",
    href: "tel:+919969193339",
  },
];

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/MuktaRedij" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/mukta-redij" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Get In Touch" title="Let's work together" />
        <p className="mx-auto -mt-10 mb-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground md:text-base">
          I'm open to software development, data and AI internships and entry-level roles. Reach out
          and I'll reply as soon as I can.
        </p>
        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-2 space-y-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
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
            <div className="flex items-center gap-4 rounded-2xl glass p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium">Mumbai</p>
              </div>
            </div>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-medium transition-all hover:border-primary/50 hover:bg-secondary/50"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {label}
                </a>
              ))}
            </div>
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
