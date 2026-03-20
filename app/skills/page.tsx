import type { Metadata } from "next";
import Section from "@/components/Section";
import SkillBadge from "@/components/SkillBadge";
import { resumeData } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: "Skills — Manal Jaber-Shehayeb",
  description: `Technical skills of ${resumeData.name}: ${resumeData.skills.flatMap((c) => c.skills.map((s) => s.label)).join(", ")}`,
  keywords: [
    "Skills",
    "Technical Skills",
    ...resumeData.skills.flatMap((c) => c.skills.map((s) => s.label)),
  ],
  openGraph: {
    title: "Skills — Manal Jaber-Shehayeb",
    description: `Technical skillset spanning ${resumeData.skills.length} categories including frontend frameworks, styling, and 3D animation.`,
  },
  other: {
    "page-context": JSON.stringify({
      page: "skills",
      skills: resumeData.skills,
    }),
  },
};

export default function SkillsPage() {
  return (
    <div className="relative mx-auto mt-36 h-max w-3/4 touch-auto pb-12">
      <Section title="Technical Skills">
        <div className="flex flex-col gap-10">
          {resumeData.skills.map((category, i) => (
            <SkillBadge key={i} category={category} />
          ))}
        </div>
      </Section>
    </div>
  );
}
