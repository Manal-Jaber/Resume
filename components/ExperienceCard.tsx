import type { Experience } from "@/lib/resume-data";
import Link from "next/link";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const { company, website, role, period, location, description, highlights, clients } =
    experience;

  return (
    <article className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-purple">
            <Link
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              {company}
            </Link>
          </h3>
          <p className="text-lg text-white">{role}</p>
        </div>
        <div className="text-sm text-white/60">
          <p>{period}</p>
          <p>{location}</p>
        </div>
      </div>

      <p className="text-white/80">{description}</p>

      <ul className="flex flex-col gap-1 text-sm text-white/70">
        {highlights.map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
            {item}
          </li>
        ))}
      </ul>

      {clients && clients.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-white/60">Clients:</span>
          {clients.map((client, i) => (
            <Link
              key={i}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-purple/20 px-3 py-1 text-purple transition-colors hover:bg-purple/30"
            >
              {client.name}
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
