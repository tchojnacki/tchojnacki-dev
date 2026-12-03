import { IconMoon, IconSun } from "@tabler/icons-react"

import { iconButtonClass } from "~/lib/button"

export default function ThemeToggleInner() {
  return (
    <button
      type="button"
      data-theme-toggle=""
      title="Toggle theme"
      className={iconButtonClass({ size: "sm", tone: "muted" })}
    >
      <IconSun size={18} stroke={1.75} aria-hidden="true" className="hidden dark:block" />
      <IconMoon size={18} stroke={1.75} aria-hidden="true" className="dark:hidden" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  )
}
