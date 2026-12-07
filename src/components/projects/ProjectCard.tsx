import {
  IconBrandGithub,
  IconCertificate,
  IconDownload,
  IconExternalLink,
  IconMessageStar,
  IconNotebook,
  IconSchool,
} from "@tabler/icons-react"
import type { CSSProperties } from "react"

import ActionLinks from "~/components/common/ActionLinks"
import SkillIcon from "~/components/skills/SkillIcon"
import type { Project, ProjectLink } from "~/content"
import { cn } from "~/lib/cn"

const linkLabels: Record<ProjectLink["type"], string> = {
  repository: "Repository",
  livedemo: "Live Demo",
  documentation: "Documentation",
  download: "Download",
  thesis: "Thesis",
  research: "Research Paper",
  blogpost: "Blog Post",
}

const linkIcons: Record<ProjectLink["type"], typeof IconBrandGithub> = {
  repository: IconBrandGithub,
  livedemo: IconExternalLink,
  documentation: IconNotebook,
  download: IconDownload,
  thesis: IconSchool,
  research: IconCertificate,
  blogpost: IconMessageStar,
}

const tagLabels = {
  personal: "Personal",
  academic: "Academic",
  freelance: "Freelance",
  bootcamp: "Bootcamp",
  group: "Group",
  deprecated: "Deprecated",
} as const

export type ProjectCardData = Omit<Project, "image"> & {
  img: {
    src: string
    srcSet?: string | undefined
    sizes?: string | undefined
    width: number
    height: number
    placeholder?: string | undefined
  }
  /** how long the screenshot hover scroll takes, in milliseconds */
  shotDuration: number
}

interface ProjectCardProps {
  project: ProjectCardData
  heading: number
  priority?: boolean
}

export default function ProjectCard({ project, heading, priority = false }: ProjectCardProps) {
  const H = `h${heading}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  const deprecated = project.tags.includes("deprecated")
  const shotStyle = { "--shot-duration": `${project.shotDuration}ms` } as CSSProperties

  return (
    <li
      id={project.id}
      style={shotStyle}
      className={cn(
        "group overflow-hidden rounded-xl border border-line bg-surface shadow-xs",
        deprecated && "opacity-60",
      )}
    >
      <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div
          style={
            project.img.placeholder === undefined
              ? undefined
              : { backgroundImage: `url(${project.img.placeholder})` }
          }
          className="relative overflow-hidden border-b border-line bg-subtle bg-cover bg-top before:block before:aspect-4/3 before:content-[''] md:border-r md:border-b-0"
        >
          <img
            src={project.img.src}
            srcSet={project.img.srcSet}
            sizes={project.img.sizes}
            width={project.img.width}
            height={project.img.height}
            alt=""
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top transition-[object-position] duration-600 ease-out group-focus-within:duration-(--shot-duration) group-focus-within:ease-in-out group-hover:duration-(--shot-duration) group-hover:ease-in-out motion-safe:group-focus-within:object-bottom motion-safe:group-hover:object-bottom"
          />
        </div>
        <article itemScope itemType="https://schema.org/CreativeWork" className="flex flex-col p-6">
          <div className="flex flex-wrap items-center gap-2">
            <H itemProp="name" className="mr-1 text-lg font-semibold tracking-tight text-fg">
              {project.name}
            </H>
            {project.tags.length > 0 && (
              <ul itemProp="keywords" className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <li
                    key={tag}
                    className={cn(
                      "rounded-md px-2 py-0.5 text-xs font-medium",
                      tag === "deprecated"
                        ? "bg-subtle text-fg-muted"
                        : "bg-accent-2-soft text-accent-2-text",
                    )}
                  >
                    {tagLabels[tag]}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p itemProp="abstract description" className="mt-2 text-sm/6 text-fg-muted">
            {project.description}
          </p>
          <dl className="mt-5 grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-[fit-content(8rem)_minmax(0,1fr)]">
            {project.parts.map(part => (
              <div
                key={part.name}
                className="grid items-start gap-y-1 sm:col-span-2 sm:grid-cols-subgrid"
              >
                <dt className="pt-0.5 text-xs font-medium text-fg-subtle">{part.name}</dt>
                <dd className="flex flex-wrap gap-1">
                  {part.skills.map(skill => (
                    <a
                      key={skill.id}
                      href={`/skills/${skill.id}`}
                      className="inline-flex items-center gap-1 rounded-md border border-line px-1.5 py-0.5 text-xs whitespace-nowrap text-fg-muted hover:bg-subtle hover:text-fg"
                    >
                      <SkillIcon skill={skill} className="size-3" decoration />
                      {skill.name}
                    </a>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          {project.links.length > 0 && (
            <ActionLinks
              className="mt-auto pt-6"
              links={project.links.map(link => ({
                href: link.href,
                Icon: linkIcons[link.type],
                label: linkLabels[link.type],
                qualifier: link.part,
                hrefLang: link.polish ? "pl" : undefined,
                extra: primary =>
                  link.polish && (
                    <>
                      <span
                        aria-hidden="true"
                        title="In Polish"
                        className={cn(
                          "rounded-sm px-1 text-[10px] font-semibold",
                          primary ? "bg-current/15" : "bg-subtle text-fg-muted",
                        )}
                      >
                        PL
                      </span>
                      <span className="sr-only"> (in Polish)</span>
                    </>
                  ),
              }))}
            />
          )}
        </article>
      </div>
    </li>
  )
}
