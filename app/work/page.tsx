import type { Metadata } from "next";
import Section from "@/components/Section";
import ExperienceCard from "@/components/ExperienceCard";
import { resumeData } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: "Work Experience — Manal Jaber-Shehayeb",
  description: `Work experience of ${resumeData.name}: ${resumeData.experience.map((e) => `${e.role} at ${e.company} (${e.period})`).join("; ")}`,
  keywords: [
    "Work Experience",
    "Frontend Developer",
    "Software Engineer",
    ...resumeData.experience.map((e) => e.company),
  ],
  openGraph: {
    title: "Work Experience — Manal Jaber-Shehayeb",
    description: `Professional experience spanning ${resumeData.experience.length} roles in software engineering.`,
  },
  other: {
    "page-context": JSON.stringify({
      page: "work",
      experience: resumeData.experience,
    }),
  },
};

export default function WorkPage() {
  return (
    <div className="relative mx-auto mt-36 h-max w-3/4 touch-auto pb-12">
      <Section title="Work Experience">
        <div className="flex flex-col gap-6">
          {resumeData.experience.map((exp, i) => (
            <ExperienceCard key={i} experience={exp} />
          ))}
        </div>
      </Section>
    </div>
  );
}
