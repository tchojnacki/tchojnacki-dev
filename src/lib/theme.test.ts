import { runInThisContext } from "node:vm"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { applyTheme, themeScript, toggleTheme } from "~/lib/theme"

function stubDom(storedTheme: string | null = null) {
  const classes = new Set<string>()
  const html = {
    classList: {
      contains: (c: string) => classes.has(c),
      toggle: (c: string, force: boolean) => {
        if (force) classes.add(c)
        else classes.delete(c)
      },
    },
  }
  const meta = { content: "", setAttribute: (_: string, v: string) => (meta.content = v) }
  const icons = [{ href: "/favicon.ico" }, { href: "/favicon-light.svg" }]
  const storage = new Map<string, string>()
  if (storedTheme !== null) storage.set("theme", storedTheme)

  vi.stubGlobal("document", {
    documentElement: html,
    querySelector: () => meta,
    querySelectorAll: () => icons,
  })
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => storage.get(k) ?? null,
    setItem: (k: string, v: string) => storage.set(k, v),
  })

  return { classes, meta, icons, storage }
}

let dom: ReturnType<typeof stubDom>

beforeEach(() => {
  dom = stubDom()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe(applyTheme, () => {
  it("applies the dark theme", () => {
    applyTheme("dark")
    expect(dom.classes.has("dark")).toBe(true)
    expect(dom.meta.content).toBe("#0c0f11")
    expect(dom.icons.map(i => i.href)).toStrictEqual(["/favicon.ico", "/favicon.svg"])
  })

  it("applies the light theme", () => {
    applyTheme("light")
    expect(dom.classes.has("dark")).toBe(false)
    expect(dom.meta.content).toBe("#ffffff")
    expect(dom.icons.map(i => i.href)).toStrictEqual(["/favicon-light.ico", "/favicon-light.svg"])
  })
})

describe(toggleTheme, () => {
  it("switches between themes and persists the choice", () => {
    applyTheme("dark")
    toggleTheme()
    expect(dom.classes.has("dark")).toBe(false)
    expect(dom.storage.get("theme")).toBe("light")
    toggleTheme()
    expect(dom.classes.has("dark")).toBe(true)
    expect(dom.storage.get("theme")).toBe("dark")
  })
})

describe("themeScript", () => {
  it.each([
    [null, true],
    ["dark", true],
    ["light", false],
  ])("applies the stored theme (%s)", (stored, dark) => {
    dom = stubDom(stored)
    runInThisContext(themeScript)
    expect(dom.classes.has("dark")).toBe(dark)
  })
})
