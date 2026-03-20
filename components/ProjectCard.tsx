import CustomImage from "@/subcomponents/CustomImage";
import Link from "next/link";
import type { Project } from "@/lib/resume-data";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { image, title, description, href } = project;

  const Wrapper = href && href !== "#" ? Link : "div";
  const linkProps =
    href && href !== "#"
      ? { href, target: "_blank" as const, rel: "noopener noreferrer" }
      : {};

  return (
    <Wrapper
      {...linkProps}
      className="group flex flex-col gap-3 rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
    >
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
    </Wrapper>
  );
}
