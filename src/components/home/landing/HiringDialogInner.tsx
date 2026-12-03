import { IconBrandLinkedin, IconBriefcase, IconFileCv, IconMail, IconX } from "@tabler/icons-react"

import Anchor from "~/components/common/Anchor"
import { email, linkedin, resume } from "~/consts/socials"
import { buttonClass, iconButtonClass } from "~/lib/button"

const emailHref = `${email.href}?subject=${encodeURIComponent("Quick chat?")}`
const outline = buttonClass({ variant: "outline" })

interface HiringDialogInnerProps {
  /** render the dialog open (Storybook) */
  open?: boolean
}

export default function HiringDialogInner({ open = false }: HiringDialogInnerProps) {
  return (
    <>
      <button
        type="button"
        data-hiring-open=""
        className={buttonClass({ variant: "primary", size: "lg", className: "mr-1" })}
      >
        <IconBriefcase size={18} stroke={1.75} aria-hidden="true" />
        Hire Me
      </button>
      <dialog
        id="hiring-dialog"
        aria-labelledby="hiring-title"
        open={open}
        className="m-auto w-[calc(100%-2rem)] max-w-136 rounded-xl border border-line bg-surface p-0 text-fg shadow-lg backdrop:bg-overlay"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 id="hiring-title" className="text-lg font-semibold tracking-tight">
            Looking for work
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
        <p className="px-6 py-5 leading-7 text-fg-muted">
          I&nbsp;am looking for a&nbsp;new role as a&nbsp;mid-level front-end or full-stack
          engineer, ideally remote from Poland (UTC+1) or hybrid near Wrocław. If my work looks like
          a&nbsp;good fit for your team, I&nbsp;would love to hear from you.
        </p>
        <div className="flex flex-wrap justify-end gap-2 border-t border-line px-6 py-4">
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
        </div>
      </dialog>
    </>
  )
}
