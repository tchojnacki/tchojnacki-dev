import type { SkillCardData } from "./SkillCard"
import SkillIcon from "./SkillIcon"

interface SkillChipProps {
  skill: SkillCardData
}

export default function SkillChip({ skill }: SkillChipProps) {
  return (
    <a
      href={`/skills/${skill.id}`}
      className="inline-flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 text-xs whitespace-nowrap text-fg-muted hover:bg-subtle hover:text-fg"
    >
      <SkillIcon skill={skill} className="size-3" decoration />
      {skill.name}
    </a>
  )
}
