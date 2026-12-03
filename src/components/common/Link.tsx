import type { ComponentProps } from "react"

import { cn } from "~/lib/cn"

import Anchor from "./Anchor"

export default function Link({ href, className, ...props }: ComponentProps<"a">) {
  const classes = cn("font-medium text-accent-text underline-offset-2 hover:underline", className)

  return href === undefined ? (
    <a className={classes} {...props} />
  ) : (
    <Anchor href={href} className={classes} {...props} />
  )
}
