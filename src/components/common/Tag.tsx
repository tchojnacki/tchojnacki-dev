import type { ReactNode } from "react"

import { cn } from "~/lib/cn"

interface TagProps {
  muted?: boolean
  children: ReactNode
}

export default function Tag({ muted = false, children }: TagProps) {
  return (
    <span
      className={cn(
        "rounded-md px-2 py-0.5 text-xs font-medium",
        muted ? "bg-subtle text-fg-muted" : "bg-accent-2-soft text-accent-2-text",
      )}
    >
      {children}
    </span>
  )
}
