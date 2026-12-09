import { describe, expect, it } from "vitest"

import { buttonClass, iconButtonClass } from "./button"

const classSet = (classes: string) => new Set(classes.split(" "))

describe(buttonClass, () => {
  it.each([
    [
      "primary",
      "md",
      "inline-flex h-9 items-center gap-2 rounded-lg disabled:cursor-wait bg-accent px-4 text-sm font-medium text-on-accent shadow-xs not-disabled:hover:bg-accent-hover",
    ],
    [
      "outline",
      "md",
      "inline-flex h-9 items-center gap-2 rounded-lg disabled:cursor-wait border border-line px-3 text-sm font-medium text-fg not-disabled:hover:border-line-strong not-disabled:hover:bg-subtle",
    ],
    [
      "primary",
      "lg",
      "inline-flex h-11 items-center gap-2 rounded-lg disabled:cursor-wait bg-accent px-5 text-sm font-medium text-on-accent shadow-xs not-disabled:hover:bg-accent-hover",
    ],
    [
      "outline",
      "lg",
      "inline-flex h-11 items-center gap-2 rounded-lg disabled:cursor-wait border border-line px-5 text-sm font-medium text-fg not-disabled:hover:border-line-strong not-disabled:hover:bg-subtle",
    ],
  ] as const)("returns the %s %s recipe", (variant, size, expected) => {
    expect(classSet(buttonClass({ variant, size }))).toStrictEqual(classSet(expected))
  })

  it("defaults to the md size", () => {
    expect(buttonClass({ variant: "primary" })).toBe(
      buttonClass({ variant: "primary", size: "md" }),
    )
  })

  it("appends extra classes", () => {
    expect(buttonClass({ variant: "outline", className: "mt-8" }).split(" ")).toContain("mt-8")
  })
})

describe(iconButtonClass, () => {
  it.each([
    [
      "sm",
      "muted",
      "grid size-9 place-items-center rounded-lg disabled:cursor-wait text-fg-muted not-disabled:hover:bg-subtle not-disabled:hover:text-fg",
    ],
    [
      "md",
      "fg",
      "grid size-10 place-items-center rounded-lg disabled:cursor-wait text-fg not-disabled:hover:bg-subtle not-disabled:hover:text-accent-text",
    ],
    [
      "lg",
      "fg",
      "grid size-11 place-items-center rounded-lg disabled:cursor-wait text-fg not-disabled:hover:bg-subtle not-disabled:hover:text-accent-text",
    ],
  ] as const)("returns the %s %s recipe", (size, tone, expected) => {
    expect(classSet(iconButtonClass({ size, tone }))).toStrictEqual(classSet(expected))
  })

  it("appends extra classes", () => {
    expect(iconButtonClass({ size: "sm", tone: "muted", className: "-mr-2" }).split(" ")).toContain(
      "-mr-2",
    )
  })
})
