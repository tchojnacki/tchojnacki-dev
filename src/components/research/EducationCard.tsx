import type { ReactNode } from "react"

import Link from "~/components/common/Link"
import type { SkillCardData } from "~/components/skills/SkillCard"
import SkillChip from "~/components/skills/SkillChip"
import type { Education } from "~/content"

import EntryHeader from "./EntryHeader"

export type EducationCardData = Omit<Education, "entry" | "skills"> & { skills: SkillCardData[] }

interface EducationCardProps {
  education: EducationCardData
  heading: number
  children?: ReactNode
}

function Detail({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="grid items-start gap-y-1 sm:col-span-2 sm:grid-cols-subgrid">
      <dt className="pt-0.5 text-xs font-medium text-fg-subtle">{name}</dt>
      <dd className="text-sm text-fg-muted">{children}</dd>
    </div>
  )
}

export default function EducationCard({ education, heading, children }: EducationCardProps) {
  const { institution, faculty, start, end, speciality, grade, awards } = education

  return (
    <li
      id={education.id}
      className="scroll-mt-2 rounded-xl border border-line bg-surface shadow-xs"
    >
      <article className="flex flex-col p-6">
        <EntryHeader
          heading={heading}
          title={
            <Link href={education.href} quiet>
              {education.degree} in {education.field}
            </Link>
          }
          tag={education.abbreviation}
          start={start}
          end={end}
          ongoing={end === undefined}
        />
        <p className="mt-2 text-sm/6 text-fg-muted">
          <Link href={institution.href} quiet>
            {institution.name}
          </Link>
          {", "}
          <Link href={faculty.href} quiet>
            {faculty.name}
          </Link>
        </p>
        {children}
        <dl className="mt-5 grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-[fit-content(8rem)_minmax(0,1fr)]">
          {speciality !== undefined && <Detail name="Speciality">{speciality}</Detail>}
          {grade !== undefined && <Detail name="Grade">{grade}</Detail>}
          {awards.length > 0 && (
            <Detail name="Awards">
              <ul className="space-y-1">
                {awards.map(({ name, years, href }) => (
                  <li key={name}>
                    {href === undefined ? (
                      name
                    ) : (
                      <Link href={href} quiet>
                        {name}
                      </Link>
                    )}
                    {years !== undefined && (
                      <span className="text-fg-subtle tabular-nums"> ({years})</span>
                    )}
                  </li>
                ))}
              </ul>
            </Detail>
          )}
          <Detail name="Skills">
            <span className="flex flex-wrap gap-1">
              {education.skills.map(skill => (
                <SkillChip key={skill.id} skill={skill} />
              ))}
            </span>
          </Detail>
        </dl>
      </article>
    </li>
  )
}
