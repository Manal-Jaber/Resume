import type { Metadata } from "next";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { resumeData } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: "Projects — Manal Jaber-Shehayeb",
  description: `Personal projects by ${resumeData.name}: ${resumeData.projects.map((p) => `${p.title} — ${p.description}`).join("; ")}`,
  keywords: [
    "Projects",
    "Portfolio",
    "Three.js",
    "3D Web",
    ...resumeData.projects.map((p) => p.title),
  ],
  openGraph: {
    title: "Projects — Manal Jaber-Shehayeb",
    description: `A portfolio of ${resumeData.projects.length} personal and professional projects.`,
  },
  other: {
    "page-context": JSON.stringify({
      page: "projects",
      projects: resumeData.projects,
    }),
  },
};

export default function ProjectsPage() {
  return (
    <div className="relative mx-auto mt-36 h-max w-3/4 touch-auto pb-12">
      <Section title="Projects">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resumeData.projects.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </Section>
    </div>
  );
}
