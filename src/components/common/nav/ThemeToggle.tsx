import { IconMoon, IconSun } from "@tabler/icons-react"

import { useIsHydrated } from "~/hooks/useIsHydrated"
import { iconButtonClass } from "~/lib/button"
import { toggleTheme } from "~/lib/theme"

export default function ThemeToggle() {
  const isHydrated = useIsHydrated()

  return (
    <button
      type="button"
      disabled={!isHydrated}
      title="Toggle theme"
      onClick={toggleTheme}
      className={iconButtonClass({ size: "sm", tone: "muted" })}
    >
      <IconSun size={18} stroke={1.75} aria-hidden="true" className="hidden dark:block" />
      <IconMoon size={18} stroke={1.75} aria-hidden="true" className="dark:hidden" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  )
}
