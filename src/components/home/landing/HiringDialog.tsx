import { IconBrandLinkedin, IconBriefcase, IconFileCv, IconMail } from "@tabler/icons-react"
import { useRef } from "react"

import Anchor from "~/components/common/Anchor"
import Dialog from "~/components/common/Dialog"
import { email, linkedin, resume } from "~/consts/socials"
import { useIsHydrated } from "~/hooks/useIsHydrated"
import { buttonClass } from "~/lib/button"

const emailHref = `${email.href}?subject=${encodeURIComponent("Quick chat?")}`
const outline = buttonClass({ variant: "outline" })

interface HiringDialogProps {
  /** render the dialog open (Storybook) */
  open?: boolean
}

export default function HiringDialog({ open = false }: HiringDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const isHydrated = useIsHydrated()

  return (
    <>
      <button
        type="button"
        disabled={!isHydrated}
        className={buttonClass({ variant: "primary", size: "lg", className: "mr-1" })}
        onClick={() => {
          dialogRef.current?.showModal()
        }}
      >
        <IconBriefcase size={18} stroke={1.75} aria-hidden="true" />
        Hire Me
      </button>
      <Dialog
        dialogRef={dialogRef}
        titleId="hiring-title"
        title="Looking for work"
        open={open}
        footer={
          <>
            <Anchor href={emailHref} className={outline}>
              <IconMail size={16} stroke={1.75} aria-hidden="true" className="text-fg-muted" />
              Email
            </Anchor>
            <Anchor href={linkedin.href} className={outline}>
              <IconBrandLinkedin
                size={16}
                stroke={1.75}
                aria-hidden="true"
                className="text-fg-muted"
              />
              LinkedIn
            </Anchor>
            <Anchor href={resume.href} className={buttonClass({ variant: "primary" })}>
              <IconFileCv size={16} stroke={1.75} aria-hidden="true" />
              View Resume
            </Anchor>
          </>
        }
      >
        <p className="px-6 py-5 leading-7 text-fg-muted">
          I&nbsp;am looking for a&nbsp;new role as a&nbsp;mid-level front-end or full-stack
          engineer, ideally remote from Poland (UTC+1) or hybrid near Wrocław. If my work looks like
          a&nbsp;good fit for your team, I&nbsp;would love to hear from you.
        </p>
      </Dialog>
    </>
  )
}
