import { cn } from "~/lib/cn"

interface KeywordsProps {
  keywords: string[]
  className?: string
}

export default function Keywords({ keywords, className }: KeywordsProps) {
  if (keywords.length === 0) return null

  return (
    <p className={cn("text-sm/6 text-fg-muted italic", className)}>
      <span className="sr-only">Keywords: </span>
      <span itemProp="keywords">{keywords.join(", ")}</span>
    </p>
  )
}
