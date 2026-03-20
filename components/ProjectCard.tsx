import CustomImage from "@/subcomponents/CustomImage";
import Link from "next/link";
import type { Project } from "@/lib/resume-data";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { image, title, description, href } = project;
  const isLink = href && href !== "#";

  const content = (
    <>
      <div className="flex items-center justify-center rounded bg-white px-4 py-2">
        <CustomImage
          img={image}
          className="h-44 w-auto object-scale-down"
        />
      </div>
      <h3 className="text-xl font-semibold text-white group-hover:text-purple transition-colors">
        {title}
      </h3>
      <p className="text-sm text-white/70">{description}</p>
    </>
  );

  const className = "group flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10";

  if (isLink) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
