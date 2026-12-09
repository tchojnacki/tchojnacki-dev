import { IconMenu2, IconX } from "@tabler/icons-react"
import { clsx } from "clsx"
import { useEffect, useRef, useState } from "react"

import { useIsHydrated } from "~/hooks/useIsHydrated"
import { iconButtonClass } from "~/lib/button"

import ThemeToggle from "./ThemeToggle"

interface NavInnerProps {
  links: { href: string; label: string; current: boolean }[]
  defaultOpen?: boolean
}

export default function NavInner({ links, defaultOpen = false }: NavInnerProps) {
  const [open, setOpen] = useState(defaultOpen)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const isHydrated = useIsHydrated()

  useEffect(() => {
    if (!open) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setOpen(false)
      buttonRef.current?.focus()
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-canvas/70 backdrop-blur-lg backdrop-saturate-150">
      <nav
        aria-label="Main"
        onBlur={event => {
          // only when focus moves to another element, so clicks on non-focusable spots or window blur keep it open
          const next = event.relatedTarget
          if (!(next instanceof Node) || event.currentTarget.contains(next)) return
          setOpen(false)
        }}
      >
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
                    className={clsx(
                      "inline-flex h-14 items-center px-3",
                      current ? "font-medium text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeToggle />
            <button
              type="button"
              ref={buttonRef}
              disabled={!isHydrated}
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label="Menu"
              title="Menu"
              className={iconButtonClass({
                size: "sm",
                tone: "muted",
                className: "group sm:hidden",
              })}
              onClick={() => {
                setOpen(!open)
              }}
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
        <div id="mobile-menu" hidden={!open} className="border-t border-line sm:hidden">
          <ul className="mx-auto w-full max-w-6xl px-6 py-2">
            {links.map(({ href, label, current }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => {
                    setOpen(false)
                  }}
                  className={clsx(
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
