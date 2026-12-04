import type { ReactNode } from "react"

interface PageHeaderProps {
  title: string
  titleContent?: ReactNode
  lead?: string
  children?: ReactNode
}

export default function PageHeader({ title, titleContent, lead, children }: PageHeaderProps) {
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pt-14 pb-10 sm:pt-16">
      <h1 className="text-4xl font-semibold tracking-tight text-fg">{titleContent ?? title}</h1>
      {lead !== undefined && <p className="mt-4 text-lg leading-relaxed text-fg-muted">{lead}</p>}
      {children}
    </header>
  )
}
