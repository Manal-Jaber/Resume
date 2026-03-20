import type { Metadata } from "next";
import Intro from "@/components/Intro";
import Section from "@/components/Section";
import Link from "next/link";
import { resumeData } from "@/lib/resume-data";

export const metadata: Metadata = {
  title: "Manal Jaber-Shehayeb — Software Engineer",
  description: resumeData.summary,
  keywords: [
    "Manal Jaber-Shehayeb",
    "Software Engineer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  openGraph: {
    title: "Manal Jaber-Shehayeb — Software Engineer",
    description: resumeData.summary,
    type: "website",
  },
  other: {
    "page-context": JSON.stringify({
      page: "home",
      name: resumeData.name,
      title: resumeData.title,
      summary: resumeData.summary,
      contact: resumeData.contact,
    }),
  },
};

export default function Home() {
  const { name, title, summary, contact } = resumeData;

  return (
    <div className="relative mx-auto mt-36 h-max w-3/4 touch-auto pb-12">
      <Intro name={name} title={title} />

      <Section title="About Me" className="mt-16">
        <p className="max-w-2xl text-white/80">{summary}</p>
      </Section>

      <Section title="Get in Touch" className="mt-16">
        <div className="flex flex-wrap gap-4 text-sm">
          <Link
            href={`mailto:${contact.email}`}
            className="rounded-full bg-purple/20 px-4 py-2 text-purple transition-colors hover:bg-purple/30"
          >
            {contact.email}
          </Link>
          <Link
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-purple/20 px-4 py-2 text-purple transition-colors hover:bg-purple/30"
          >
            LinkedIn
          </Link>
          <Link
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-purple/20 px-4 py-2 text-purple transition-colors hover:bg-purple/30"
          >
            GitHub
          </Link>
          <Link
            href={`https://wa.me/${contact.phone.replace(/\+/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-purple/20 px-4 py-2 text-purple transition-colors hover:bg-purple/30"
          >
            {contact.phone}
          </Link>
        </div>
      </Section>

      <Section title="Explore" className="mt-16">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {resumeData.navItems
            .filter((item) => item.href !== "/")
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-6 py-4 text-white transition-colors hover:bg-white/10 hover:text-purple"
              >
                {item.label}
              </Link>
            ))}
        </div>
      </Section>
    </div>
  );
}
