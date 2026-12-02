import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CertificationsAchievements } from "./CertificationsAchievements";

describe("Certifications & Achievements section", () => {
  it("renders the provided certifications with safe external links", () => {
    const html = renderToStaticMarkup(<CertificationsAchievements />);

    expect(html).toContain("Generative AI Literacy");
    expect(html).toContain("NASSCOM FutureSkills Prime (MeitY)");
    expect(html).toContain("Introduction to Generative AI Studio");
    expect(html).toContain("Google Cloud course on Simplilearn SkillUP");
    expect(html).toContain("Microwave Satellite Data Processing");
    expect(html).toContain(
      'href="https://drive.google.com/file/d/16bSlI-jnhM4q34BSu4D77D5PzYlL3lU0/view?usp=sharing"',
    );
    expect(html).toContain('target="_blank" rel="noopener noreferrer"');
    expect(html).toContain("View all certificates on GitHub");
  });

  it("renders the provided achievements without adding metrics", () => {
    const html = renderToStaticMarkup(<CertificationsAchievements />);

    expect(html).toContain("Top 10 Finalist");
    expect(html).toContain("Ashwamedh Hackathon, among 200+ teams");
    expect(html).toContain("Top 15 Teams");
    expect(html).toContain(
      "Habitia 2025, Vivekanand Education Society (Startup &amp; Innovation Challenge), among Top 15 teams",
    );
  });
});
