import { describe, expect, it } from "vitest"

import { linkAttrs, newTabHint } from "./links"

describe(linkAttrs, () => {
  it.each([
    ["/blog", {}],
    ["#cite-1", {}],
    ["/cv.pdf", { target: "_blank", rel: "noreferrer" }],
    ["https://github.com", { target: "_blank", rel: "noreferrer" }],
  ])("returns attributes for %s", (href, expected) => {
    expect(linkAttrs({ href })).toStrictEqual(expected)
  })
})

describe(newTabHint, () => {
  it.each([
    ["/blog", null],
    ["#cite-1", null],
    ["/cv.pdf", "(PDF, opens in new tab)"],
    ["https://github.com", "(opens in new tab)"],
  ])("returns the hint for %s", (href, expected) => {
    expect(newTabHint({ href })).toBe(expected)
  })
})
