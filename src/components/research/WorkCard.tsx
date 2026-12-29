import {
  IconBrandGithub,
  IconCertificate,
  IconChevronRight,
  IconCode,
  IconFileText,
  IconFileTypePdf,
  IconMessageStar,
} from "@tabler/icons-react"
import { Fragment, type ReactNode } from "react"

import ActionLinks from "~/components/common/ActionLinks"
import Link from "~/components/common/Link"
import PolishBadge from "~/components/common/PolishBadge"
import type { SkillCardData } from "~/components/skills/SkillCard"
import SkillChip from "~/components/skills/SkillChip"
import type { Work, WorkLink } from "~/content"

import EntryHeader from "./EntryHeader"
import Keywords from "./Keywords"

const linkLabels: Record<WorkLink["type"], string> = {
  article: "Article",
  preprint: "Preprint",
  thesis: "Thesis",
  project: "Project",
  repository: "Repository",
  blogpost: "Blog Post",
}

const linkIcons: Record<WorkLink["type"], typeof IconBrandGithub> = {
  article: IconCertificate,
  preprint: IconFileText,
  thesis: IconFileTypePdf,
  project: IconCode,
  repository: IconBrandGithub,
  blogpost: IconMessageStar,
}

export type WorkCardData = Omit<Work, "bibtex" | "entry" | "skills"> & { skills: SkillCardData[] }

const typeLabels: Record<Work["type"], string> = {
  article: "Journal Article",
  preprint: "Preprint",
  thesis: "Thesis",
}

const levelLabels: Record<NonNullable<Work["level"]>, string> = {
  master: "Master's Thesis",
  bachelor: "Bachelor's Thesis",
}

interface WorkCardProps {
  work: WorkCardData
  heading: number
  cite?: ReactNode
  children?: ReactNode
}

export default function WorkCard({ work, heading, cite, children }: WorkCardProps) {
  const { venue } = work

  return (
    <li id={work.id} className="scroll-mt-2 rounded-xl border border-line bg-surface shadow-xs">
      <article
        itemScope
        itemType={`https://schema.org/${work.type === "thesis" ? "Thesis" : "ScholarlyArticle"}`}
        className="flex flex-col p-6"
      >
        <EntryHeader
          heading={heading}
          title={work.title}
          tag={work.level === undefined ? typeLabels[work.type] : levelLabels[work.level]}
          start={work.date}
          published
        />
        <p className="mt-2 text-sm/6 text-fg-muted">
          {work.authors.map(({ name, href }, i) => (
            <Fragment key={name}>
              {i > 0 && ", "}
              <span itemProp="author" itemScope itemType="https://schema.org/Person">
                <Link itemProp="url" href={href} quiet>
                  <span itemProp="name">{name}</span>
                </Link>
              </span>
            </Fragment>
          ))}
        </p>
        <p className="text-sm/6 text-fg-muted">
          {venue.href === undefined ? (
            venue.name
          ) : (
            <Link href={venue.href} quiet>
              {venue.name}
            </Link>
          )}
          {venue.details !== undefined && `, ${venue.details}`}
        </p>
        <details className="group mt-4 motion-safe:details-content:grid motion-safe:details-content:grid-rows-[0fr] motion-safe:details-content:transition-[grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-300 motion-safe:details-content:ease-out motion-safe:open:details-content:grid-rows-[1fr]">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-sm text-sm font-medium text-accent-text underline-offset-2 select-none hover:underline [&::-webkit-details-marker]:hidden">
            <IconChevronRight
              size={16}
              stroke={1.75}
              aria-hidden="true"
              className="duration-300 ease-out group-open:rotate-90 motion-safe:transition-transform"
            />
            Abstract
          </summary>
          <div itemProp="abstract" className="min-h-0 max-w-prose overflow-hidden">
            {children}
          </div>
        </details>
        <Keywords keywords={work.keywords} className="mt-3" />
        <ul className="mt-4 flex flex-wrap gap-1">
          {work.skills.map(skill => (
            <li key={skill.id} className="flex">
              <SkillChip skill={skill} />
            </li>
          ))}
        </ul>
        <div className="flex items-end gap-2 pt-6">
          <ActionLinks
            className="min-w-0 flex-1"
            links={work.links.map(link => ({
              href: link.href,
              Icon: linkIcons[link.type],
              label: linkLabels[link.type],
              qualifier: link.part,
              hrefLang: link.polish ? "pl" : undefined,
              extra: primary => link.polish && <PolishBadge primary={primary} />,
            }))}
          />
          {cite}
        </div>
      </article>
    </li>
  )
}
