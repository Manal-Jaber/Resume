import type { Education } from "@/lib/resume-data";

interface EducationCardProps {
  education: Education;
}

export default function EducationCard({ education }: EducationCardProps) {
  const { institution, degree, field, period, location, description } = education;

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-purple">{institution}</h3>
          <p className="text-lg text-white">
            {degree} — {field}
          </p>
        </div>
        <div className="text-sm text-white/60">
          <p>{period}</p>
          <p>{location}</p>
        </div>
      </div>
      <p className="text-white/80">{description}</p>
    </article>
  );
}
