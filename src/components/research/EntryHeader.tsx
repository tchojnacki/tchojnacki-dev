import type { ReactNode } from "react"

import Tag from "~/components/common/Tag"
import { cn } from "~/lib/cn"
import { formatDuration, formatYearMonth } from "~/lib/format"

interface EntryHeaderProps {
  heading: number
  title: ReactNode
  tag?: string
  start: string
  end?: string | undefined
  ongoing?: boolean
  compact?: boolean
  /** add schema.org properties of a published work */
  published?: boolean
}

export default function EntryHeader({
  heading,
  title,
  tag,
  start,
  end,
  ongoing = false,
  compact = false,
  published = false,
}: EntryHeaderProps) {
  const lastMonth = ongoing ? new Date().toISOString().slice(0, 7) : end
  const H = `h${heading}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

  return (
    <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
        <H
          itemProp={published ? "name headline" : undefined}
          className={cn(
            "max-w-prose text-fg",
            compact ? "font-medium" : "text-lg font-semibold tracking-tight",
          )}
        >
          {title}
        </H>
        {tag !== undefined && <Tag>{tag}</Tag>}
      </div>
      <p className="shrink-0 text-sm whitespace-nowrap text-fg-subtle tabular-nums">
        <span title={lastMonth === undefined ? undefined : formatDuration(start, lastMonth)}>
          <time itemProp={published ? "datePublished" : undefined} dateTime={start}>
            {formatYearMonth(start)}
          </time>
          {end !== undefined && (
            <>
              {" – "}
              <time dateTime={end}>{formatYearMonth(end)}</time>
            </>
          )}
          {ongoing && " – Present"}
        </span>
      </p>
    </div>
  )
}
