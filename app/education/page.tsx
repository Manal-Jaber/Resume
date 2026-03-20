import type { Metadata } from "next";
import Section from "@/components/Section";
import EducationCard from "@/components/EducationCard";
import { resumeData } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: "Education — Manal Jaber-Shehayeb",
  description: `Education background of ${resumeData.name}: ${resumeData.education.map((e) => `${e.degree} in ${e.field} at ${e.institution}`).join("; ")}. Also includes teaching experience in Math, Physics, and research in Cosmology.`,
  keywords: [
    "Education",
    "Physics",
    "Nuclear Physics",
    "Master's Degree",
    ...resumeData.education.map((e) => e.institution),
  ],
  openGraph: {
    title: "Education — Manal Jaber-Shehayeb",
    description: `Educational background of ${resumeData.name}, including a Master's in Nuclear and Subatomic Physics.`,
  },
  other: {
    "page-context": JSON.stringify({
      page: "education",
      education: resumeData.education,
      additionalContext:
        "Also taught Mathematics and Physics at various institutions. Conducted research in Cosmology.",
    }),
  },
};

export default function EducationPage() {
  return (
    <div className="relative mx-auto mt-36 h-max w-3/4 touch-auto pb-12">
      <Section title="Education">
        <div className="flex flex-col gap-6">
          {resumeData.education.map((edu, i) => (
            <EducationCard key={i} education={edu} />
          ))}
        </div>
      </Section>

      <Section title="Teaching & Research" className="mt-12">
        <div className="rounded-lg border border-white/10 bg-white/5 p-6">
          <p className="text-white/80">
            Extensive experience teaching Mathematics and Physics at various
            schools and institutions. Conducted research in Cosmology,
            combining theoretical knowledge with practical experimentation.
          </p>
        </div>
      </Section>
    </div>
  );
}
