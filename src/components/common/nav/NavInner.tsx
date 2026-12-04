import { IconMenu2, IconX } from "@tabler/icons-react"
import type { ReactNode } from "react"

import { iconButtonClass } from "~/lib/button"
import { cn } from "~/lib/cn"

import ThemeToggleInner from "./ThemeToggleInner"

interface NavInnerProps {
  links: { href: string; label: string; current: boolean }[]
  themeToggle?: ReactNode
}

export default function NavInner({ links, themeToggle = <ThemeToggleInner /> }: NavInnerProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas/70 backdrop-blur-lg backdrop-saturate-150">
      <nav aria-label="Main">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6">
          <a
            href="/"
            className="-ml-2 inline-flex h-9 items-center rounded-md px-2 text-sm font-semibold tracking-tight"
          >
            tchojnacki<span className="text-fg-subtle">.dev</span>
          </a>
          <div className="-mr-2 flex items-center">
            <ul className="hidden items-center text-sm sm:mr-5 sm:flex">
              {links.map(({ href, label, current }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "inline-flex h-14 items-center px-3",
                      current ? "font-medium text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            {themeToggle}
            <button
              type="button"
              data-menu-toggle=""
              aria-controls="mobile-menu"
              aria-expanded="false"
              aria-label="Menu"
              title="Menu"
              className={iconButtonClass({
                size: "sm",
                tone: "muted",
                className: "group sm:hidden",
              })}
            >
              <IconMenu2
                size={18}
                stroke={1.75}
                aria-hidden="true"
                className="group-aria-expanded:hidden"
              />
              <IconX
                size={18}
                stroke={1.75}
                aria-hidden="true"
                className="hidden group-aria-expanded:block"
              />
            </button>
          </div>
        </div>
        <div id="mobile-menu" hidden className="border-t border-line sm:hidden">
          <ul className="mx-auto w-full max-w-6xl px-6 py-2">
            {links.map(({ href, label, current }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center text-base",
                    current ? "font-medium text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  )
}
