import type { ReactNode } from "react"

import { cn } from "~/lib/cn"

interface SectionProps {
  id: string
  band?: boolean
  children?: ReactNode
}

export default function Section({ id, band = false, children }: SectionProps) {
  return (
    <section id={id} className={cn("border-t border-line", band && "bg-band")}>
      <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-16">{children}</div>
    </section>
  )
}
