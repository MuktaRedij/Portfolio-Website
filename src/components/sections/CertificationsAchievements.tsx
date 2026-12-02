import { Award, ExternalLink, Github, Trophy } from "lucide-react";
import { SectionHeading } from "../common/SectionHeading";

const certifications = [
  {
    title: "Generative AI Literacy",
    issuer: "NASSCOM FutureSkills Prime (MeitY)",
    date: "Dec 2025",
    href: "https://drive.google.com/file/d/16bSlI-jnhM4q34BSu4D77D5PzYlL3lU0/view?usp=sharing",
  },
  {
    title: "Introduction to Generative AI Studio",
    issuer: "Google Cloud course on Simplilearn SkillUP",
    date: "Dec 2025",
    href: "https://drive.google.com/file/d/1TcO1c7n2V9wAuU1ZtXPhcTVBdywg9t22/view?usp=sharing",
  },
  {
    title: "Microwave Satellite Data Processing",
    issuer: "IIT Bombay Educational Outreach",
    date: "June 2025",
    href: "https://drive.google.com/file/d/1tfcHPTXzFqSKwMrdA3hJNugRED1dHzs0/view?usp=sharing",
  },
];

const achievements = [
  {
    title: "Top 10 Finalist",
    description: "Ashwamedh Hackathon, among 200+ teams",
  },
  {
    title: "Top 15 Teams",
    description:
      "Habitia 2025, Vivekanand Education Society (Startup & Innovation Challenge), among Top 15 teams",
  },
];

export function CertificationsAchievements() {
  return (
    <section id="achievements" className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Credentials" title="Certifications & Achievements" />
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <div className="space-y-5">
            <h3 className="text-xl font-semibold">Certifications</h3>
            <div className="grid auto-rows-fr gap-4">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start gap-4 rounded-2xl glass glass-hover p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold leading-snug">{cert.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{cert.date}</p>
                  </div>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-primary opacity-70 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
            <a
              href="https://github.com/MuktaRedij/Achievements-and-Certifications"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
              View all certificates on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-5">
            <h3 className="text-xl font-semibold">Achievements</h3>
            <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="flex h-full items-start gap-4 rounded-2xl glass glass-hover p-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-gradient-to-br from-primary/20 to-accent/20">
                    <Trophy className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold leading-snug">{achievement.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {achievement.description}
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
