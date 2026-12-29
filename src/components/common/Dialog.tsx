import { IconX } from "@tabler/icons-react"
import type { ReactNode, RefObject } from "react"

import { iconButtonClass } from "~/lib/button"
import { cn } from "~/lib/cn"

interface DialogProps {
  dialogRef?: RefObject<HTMLDialogElement>
  titleId: string
  title: string
  /** render the dialog open (Storybook) */
  open?: boolean
  footer?: ReactNode
  className?: string
  children: ReactNode
}

export default function Dialog({
  dialogRef,
  titleId,
  title,
  open = false,
  footer,
  className,
  children,
}: DialogProps) {
  return (
    <dialog
      ref={dialogRef ?? null}
      aria-labelledby={titleId}
      open={open}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-136 rounded-xl border border-line bg-surface p-0 text-fg shadow-lg backdrop:bg-overlay",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 id={titleId} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        <form method="dialog">
          <button
            aria-label="Close"
            title="Close"
            className={iconButtonClass({ size: "sm", tone: "muted", className: "-mr-2" })}
          >
            <IconX size={18} stroke={1.75} aria-hidden="true" />
          </button>
        </form>
      </div>
      {children}
      {footer !== undefined && (
        <div className="flex flex-wrap justify-end gap-2 border-t border-line px-6 py-4">
          {footer}
        </div>
      )}
    </dialog>
  )
}
