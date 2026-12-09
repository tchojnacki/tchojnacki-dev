import type { ComponentProps } from "react"

import Link from "~/components/common/Link"

type HeadingProps<T extends "h1" | "h2" | "h3" | "h4"> = Omit<ComponentProps<T>, "id"> & {
  id?: string
}

function H1({ children, id }: HeadingProps<"h1">) {
  return (
    <h2 id={id} className="mt-12 mb-4 text-2xl font-semibold tracking-tight text-fg">
      <a href={`#${id}`}>{children}</a>
    </h2>
  )
}

function H2({ children, id }: HeadingProps<"h2">) {
  return (
    <h3 id={id} className="mt-10 mb-3 text-xl font-semibold tracking-tight text-fg">
      <a href={`#${id}`}>{children}</a>
    </h3>
  )
}

function H3({ children, id }: HeadingProps<"h3">) {
  return (
    <h4 id={id} className="mt-8 mb-2 text-lg font-semibold tracking-tight text-fg">
      <a href={`#${id}`}>{children}</a>
    </h4>
  )
}

function H4({ children, id }: HeadingProps<"h4">) {
  return (
    <h5 id={id} className="mt-6 mb-2 font-semibold text-fg">
      <a href={`#${id}`}>{children}</a>
    </h5>
  )
}

function P({ children }: ComponentProps<"p">) {
  return <p className="my-5 leading-7 text-fg-muted">{children}</p>
}

function Strong({ children }: ComponentProps<"strong">) {
  return <strong className="font-semibold text-fg in-[a]:text-inherit">{children}</strong>
}

function Code({ children }: ComponentProps<"code">) {
  return (
    <code className="rounded-md border border-line bg-subtle px-1 py-0.5 font-mono text-[0.875em] text-fg">
      {children}
    </code>
  )
}

function Blockquote({ children }: ComponentProps<"blockquote">) {
  return (
    <blockquote className="my-6 rounded-r-lg border-l-4 border-line-strong bg-band px-4 py-3 leading-7 text-fg-muted italic *:first:mt-0 *:last:mb-0">
      {children}
    </blockquote>
  )
}

function Ul({ children }: ComponentProps<"ul">) {
  return (
    <ul className="my-5 list-disc space-y-2 pl-6 leading-7 text-fg-muted marker:text-fg-subtle">
      {children}
    </ul>
  )
}

function Ol({ children }: ComponentProps<"ol">) {
  return (
    <ol className="my-5 list-decimal space-y-2 pl-6 leading-7 text-fg-muted marker:text-fg-subtle">
      {children}
    </ol>
  )
}

export const typography = {
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  p: P,
  a: Link,
  strong: Strong,
  code: Code,
  blockquote: Blockquote,
  ul: Ul,
  ol: Ol,
}
