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
          "rounded-sm px-1 text-[10px] font-semibold",
          primary ? "bg-current/15" : "bg-subtle text-fg-muted",
        )}
      >
        PL
      </span>
      <span className="sr-only"> (in Polish)</span>
    </>
  )
}
