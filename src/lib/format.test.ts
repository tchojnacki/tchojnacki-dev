import { describe, expect, it } from "vitest"

import {
  canonize,
  formatDate,
  formatDuration,
  formatLongDate,
  formatYearMonth,
  slugify,
} from "./format"

describe(canonize, () => {
  it.each([
    ["", ""],
    ["/path/to", "path/to"],
    ["path/to/", "path/to"],
    ["//path/to//", "path/to"],
  ])("canonizes %s to %s", (input, expected) => {
    expect(canonize(input)).toBe(expected)
  })
})

describe(slugify, () => {
  it.each([
    ["", ""],
    ["About me", "about-me"],
    ["Recent posts", "recent-posts"],
    ["Featured skills", "featured-skills"],
    ["Featured projects", "featured-projects"],
    ["Related skills", "related-skills"],
    ["Related projects", "related-projects"],
  ])("slugifies '%s' to '%s'", (value, slug) => {
    expect(slugify(value)).toBe(slug)
  })
})

describe(formatDate, () => {
  it("formats a date as a short US date", () => {
    expect(formatDate(new Date(2024, 2, 5))).toBe("Mar 5, 2024")
  })
})

describe(formatLongDate, () => {
  it("formats a date as a long US date", () => {
    expect(formatLongDate(new Date(2024, 2, 5))).toBe("March 5, 2024")
  })
})

describe(formatYearMonth, () => {
  it.each([
    ["2024-01", "Jan 2024"],
    ["2026-06", "Jun 2026"],
  ])("formats %s as %s", (input, expected) => {
    expect(formatYearMonth(input)).toBe(expected)
  })
})

describe(formatDuration, () => {
  it.each([
    ["2024-02", "2024-02", "1 month"],
    ["2023-07", "2023-09", "3 months"],
    ["2024-01", "2024-09", "9 months"],
    ["2024-01", "2024-10", "1 year"],
    ["2024-02", "2025-07", "1.5 years"],
    ["2020-10", "2024-01", "3.5 years"],
  ])("formats %s to %s as %s", (start, end, expected) => {
    expect(formatDuration(start, end)).toBe(expected)
  })
})
