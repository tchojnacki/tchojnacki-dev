import type { Skill } from "~/content"

import SkillIcon from "./SkillIcon"

export type SkillCardData = Pick<Skill, "id" | "name" | "icon">

interface SkillCardProps {
  skill: SkillCardData
}

export default function SkillCard({ skill }: SkillCardProps) {
  return (
    <li className="max-w-full min-w-0">
      <a
        href={`/skills/${skill.id}`}
        className="flex h-full items-center gap-3 rounded-xl border border-line bg-canvas p-3 text-fg hover:bg-subtle sm:p-4"
      >
        <SkillIcon skill={skill} className="size-6 shrink-0" decoration />
        <span className="min-w-0 truncate font-medium">{skill.name}</span>
      </a>
    </li>
  )
}
