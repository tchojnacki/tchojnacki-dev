import type { ComponentProps } from "react"

import { cn } from "~/lib/cn"

import Anchor from "./Anchor"

type LinkProps = Omit<ComponentProps<"a">, "href" | "aria-label"> & {
  href?: string
  "aria-label"?: string
  quiet?: boolean
}

export default function Link({ href, quiet = false, className, ...props }: LinkProps) {
  const classes = cn(
    "underline-offset-2 hover:underline",
    quiet ? "hover:text-accent-text" : "font-medium text-accent-text",
    className,
  )

  return href === undefined ? (
    <a className={classes} {...props} />
  ) : (
    <Anchor href={href} className={classes} {...props} />
  )
}
