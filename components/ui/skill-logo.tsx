import type { Skill } from "@/lib/types";
import { Icon } from "./icon";
import { TechIcon } from "./tech-icon";

/** Brand logo for a skill, or its fallback lucide icon. */
export function SkillLogo({ skill, className = "size-5" }: { skill: Skill; className?: string }) {
  return skill.logo ? (
    <TechIcon icon={{ name: skill.name, preset: skill.logo, image: null }} className={className} />
  ) : (
    <Icon name={skill.icon} className={`${className} text-accent`} />
  );
}
