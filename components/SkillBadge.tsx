import CustomImage from "@/subcomponents/CustomImage";
import type { SkillCategory } from "@/lib/resume-data";

interface SkillBadgeProps {
  category: SkillCategory;
}

export default function SkillBadge({ category }: SkillBadgeProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-purple">{category.category}</h3>
      <div className="flex flex-row flex-wrap gap-6">
        {category.skills.map((skill, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
          >
            <CustomImage img={skill.icon} className="h-12 w-12" />
            <span className="text-xs text-white">{skill.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
