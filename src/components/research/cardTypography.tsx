import type { ComponentProps } from "react"

import { typography } from "~/components/blog/template/typography"
import Link from "~/components/common/Link"

function P({ children }: ComponentProps<"p">) {
  return <p className="mt-3 text-sm/6 text-fg-muted">{children}</p>
}

function Ul({ children }: ComponentProps<"ul">) {
  return (
    <ul className="mt-4 list-disc space-y-1 pl-5 text-sm/6 text-fg-muted marker:text-fg-subtle">
      {children}
    </ul>
  )
}

function A(props: ComponentProps<typeof Link>) {
  return <Link {...props} quiet />
}

export const cardTypography = { ...typography, p: P, ul: Ul, a: A }
