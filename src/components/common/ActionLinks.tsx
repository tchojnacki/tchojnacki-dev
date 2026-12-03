import type { Icon } from "@tabler/icons-react"
import type { ReactNode } from "react"

import { buttonClass } from "~/lib/button"
import { cn } from "~/lib/cn"

import Anchor from "./Anchor"

interface ActionLink {
  href: string
  Icon: Icon
  label: string
  qualifier?: string | undefined
  hrefLang?: string | undefined
  extra?: (primary: boolean) => ReactNode
}

interface ActionLinksProps {
  links: ActionLink[]
  className?: string
}

export default function ActionLinks({ links, className }: ActionLinksProps) {
  return (
    <div className={cn("flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center", className)}>
      {links.map(({ href, Icon, label, qualifier, hrefLang, extra }, i) => {
        const primary = i === 0
        return (
          <Anchor
            key={href}
            href={href}
            hrefLang={hrefLang}
            className={buttonClass({
              variant: primary ? "primary" : "outline",
              className: "justify-center whitespace-nowrap",
            })}
          >
            <Icon
              size={16}
              stroke={1.75}
              aria-hidden="true"
              className={primary ? "" : "text-fg-muted"}
            />
            {label}
            {qualifier !== undefined && (
              <span className={cn("font-normal", !primary && "text-fg-muted")}>{qualifier}</span>
            )}
            {extra?.(primary)}
          </Anchor>
        )
      })}
    </div>
  )
}
