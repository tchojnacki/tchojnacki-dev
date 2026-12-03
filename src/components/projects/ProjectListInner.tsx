import { cn } from "~/lib/cn"

import ProjectCard, { type ProjectCardData } from "./ProjectCard"

interface ProjectListInnerProps {
  projects: ProjectCardData[]
  heading: number
  priority?: boolean
  className?: string | undefined
}

export default function ProjectListInner({
  projects,
  heading,
  priority = false,
  className,
}: ProjectListInnerProps) {
  return (
    <ul className={cn("flex flex-col gap-6", className)}>
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          heading={heading}
          project={project}
          priority={priority && index === 0}
        />
      ))}
    </ul>
  )
}
