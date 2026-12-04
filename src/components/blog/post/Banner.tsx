import type { ReactNode } from "react"

import { cn } from "~/lib/cn"

interface BannerProps {
  kind: "warning" | "info"
  children?: ReactNode
  className?: string | undefined
}

export default function Banner({ kind, children, className }: BannerProps) {
  return (
    <aside
      className={cn(
        "my-6 rounded-r-lg border-l-4 px-4 py-3 leading-7 text-fg-muted *:first:mt-0 *:last:mb-0",
        kind === "info"
          ? "border-accent-text bg-accent-text/5"
          : "border-accent-2-text bg-accent-2-text/5",
        className,
      )}
    >
      {children}
    </aside>
  )
}
