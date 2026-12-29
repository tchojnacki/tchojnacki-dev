import { IconQuote } from "@tabler/icons-react"
import { useRef, type ReactNode } from "react"

import Dialog from "~/components/common/Dialog"
import { useIsHydrated } from "~/hooks/useIsHydrated"
import { iconButtonClass } from "~/lib/button"

interface CiteDialogProps {
  id: string
  /** render the dialog open (Storybook) */
  open?: boolean
  children?: ReactNode
}

export default function CiteDialog({ id, open = false, children }: CiteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isHydrated = useIsHydrated()

  return (
    <>
      <button
        type="button"
        disabled={!isHydrated}
        aria-label="Cite"
        title="Cite"
        className={iconButtonClass({ size: "sm", tone: "muted", className: "shrink-0" })}
        onClick={() => {
          dialogRef.current?.showModal()
        }}
      >
        <IconQuote size={18} stroke={1.75} aria-hidden="true" />
      </button>
      <Dialog
        dialogRef={dialogRef}
        titleId={`${id}-cite-title`}
        title="Cite this work"
        open={open}
        className="max-w-3xl"
      >
        <div className="p-6">{children}</div>
      </Dialog>
    </>
  )
}
