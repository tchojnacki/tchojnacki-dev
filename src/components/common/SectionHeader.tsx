import { IconArrowRight } from "@tabler/icons-react"

interface SectionHeaderProps {
  id: string
  title: string
  viewAll?: { href: string; label: string }
}

export default function SectionHeader({ id, title, viewAll }: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
      <h2 className="text-2xl font-semibold tracking-tight text-fg">
        <a href={`#${id}`}>{title}</a>
      </h2>
      {viewAll && (
        <a
          href={viewAll.href}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium whitespace-nowrap text-accent-text hover:underline"
        >
          {viewAll.label}
          <IconArrowRight size={16} stroke={1.75} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}
