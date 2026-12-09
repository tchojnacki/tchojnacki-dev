import type { ComponentProps } from "react"

import { cn } from "~/lib/cn"

import Anchor from "./Anchor"

type LinkProps = Omit<ComponentProps<"a">, "href" | "aria-label"> & {
  href?: string
  "aria-label"?: string
}

export default function Link({ href, className, ...props }: LinkProps) {
  const classes = cn("font-medium text-accent-text underline-offset-2 hover:underline", className)

  return href === undefined ? (
    <a className={classes} {...props} />
  ) : (
    <Anchor href={href} className={classes} {...props} />
  )
}
