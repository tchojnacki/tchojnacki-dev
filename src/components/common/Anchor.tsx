import type { ComponentProps } from "react"

import { linkAttrs, newTabHint } from "~/lib/links"

type AnchorProps = Omit<ComponentProps<"a">, "href" | "aria-label"> & {
  href: string
  "aria-label"?: string
}

export default function Anchor({ href, children, "aria-label": ariaLabel, ...props }: AnchorProps) {
  const hint = newTabHint({ href })

  return (
    <a
      href={href}
      {...linkAttrs({ href })}
      aria-label={ariaLabel === undefined || hint === null ? ariaLabel : `${ariaLabel} ${hint}`}
      {...props}
    >
      {children}
      {hint !== null && ariaLabel === undefined && <span className="sr-only"> {hint}</span>}
    </a>
  )
}
