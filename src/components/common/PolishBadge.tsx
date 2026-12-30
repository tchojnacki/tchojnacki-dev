import { cn } from "~/lib/cn"

interface PolishBadgeProps {
  primary: boolean
}

export default function PolishBadge({ primary }: PolishBadgeProps) {
  return (
    <>
      <span
        aria-hidden="true"
        title="In Polish"
        className={cn(
          "shrink-0 overflow-hidden rounded-xs",
          !primary && "outline outline-line-strong dark:outline-none",
        )}
      >
        <svg viewBox="0 0 16 10" className="h-2.5 w-4">
          <rect width="16" height="10" fill="#ffffff" />
          <rect y="5" width="16" height="5" fill="#dc143c" />
        </svg>
      </span>
      <span className="sr-only"> (in Polish)</span>
    </>
  )
}
