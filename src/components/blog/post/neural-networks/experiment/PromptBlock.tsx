import { IconChevronRight } from "@tabler/icons-react"
import type { PropsWithChildren } from "react"

export default function PromptBlock({ children }: PropsWithChildren) {
  return (
    <div className="my-6 flex items-start rounded-lg border border-line bg-subtle p-2 font-mono text-sm leading-10 text-fg">
      <IconChevronRight
        className="mt-3 mr-1 shrink-0 text-accent-text"
        size={16}
        stroke={1.75}
        aria-hidden="true"
      />
      <div className="min-w-0">{children}</div>
    </div>
  )
}
