import {
  IconBrandGithub,
  IconBrandGitlab,
  IconBrandLinkedin,
  IconFileCv,
} from "@tabler/icons-react"
import type { ReactNode } from "react"

import Anchor from "~/components/common/Anchor"
import { github, gitlab, linkedin, resume } from "~/consts/socials"
import { buttonClass, iconButtonClass } from "~/lib/button"

const iconLinks = [
  { ...linkedin, Icon: IconBrandLinkedin },
  { ...github, Icon: IconBrandGithub },
  { ...gitlab, Icon: IconBrandGitlab },
]

interface LandingInnerProps {
  sphere?: ReactNode
  hiring?: ReactNode
  openToWork?: boolean
}

export default function LandingInner({ sphere, hiring, openToWork = false }: LandingInnerProps) {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-6 py-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-10">
      <div>
        <p className="text-lg text-fg-muted">Hello, my name is</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-6xl">
          Tomasz Chojnacki
        </h1>
        <p className="mt-5 max-w-md text-xl leading-relaxed text-fg-muted">
          I am a full-stack software engineer.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-1 gap-y-3">
          {hiring}
          <Anchor
            href={resume.href}
            className={buttonClass({
              variant: openToWork ? "outline" : "primary",
              size: "lg",
              className: "mr-1 sm:mr-3",
            })}
          >
            <IconFileCv
              size={18}
              stroke={1.75}
              aria-hidden="true"
              className={openToWork ? "text-fg-muted" : ""}
            />
            {resume.label}
          </Anchor>
          <div className="flex gap-1">
            {iconLinks.map(({ href, label, Icon }) => (
              <Anchor
                key={href}
                href={href}
                aria-label={label}
                title={label}
                className={iconButtonClass({ size: "lg", tone: "fg" })}
              >
                <Icon size={26} stroke={1.6} aria-hidden="true" />
              </Anchor>
            ))}
          </div>
        </div>
      </div>
      <div className="grid h-[min(20rem,80vw)] w-full items-center justify-items-center text-accent-text sm:justify-items-start lg:h-[26rem] lg:justify-items-center">
        {sphere}
      </div>
    </section>
  )
}
