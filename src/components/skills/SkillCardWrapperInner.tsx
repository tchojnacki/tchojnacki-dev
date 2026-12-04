import { cn } from "~/lib/cn"

import SkillCard, { type SkillCardData } from "./SkillCard"

interface SkillCardWrapperInnerProps {
  skills: SkillCardData[]
  className?: string | undefined
}

export default function SkillCardWrapperInner({ skills, className }: SkillCardWrapperInnerProps) {
  return (
    <ul className={cn("flex flex-wrap gap-3 xl:grid xl:grid-cols-5 xl:gap-4", className)}>
      {skills.map(skill => (
        <SkillCard key={skill.id} skill={skill} />
      ))}
    </ul>
  )
}
