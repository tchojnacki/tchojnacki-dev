import { Fragment, type ReactNode } from "react"

import Banner from "~/components/blog/post/Banner"
import Link from "~/components/common/Link"
import type { Brt } from "~/lib/brt"

interface HiringBannerProps {
  openToWork: boolean
  statement: Brt
}

export default function HiringBanner({ openToWork, statement }: HiringBannerProps) {
  if (!openToWork) {
    return (
      <p className="mt-12 text-sm text-fg-subtle italic">
        The views expressed in this post are my own and do not reflect those of my employer.
      </p>
    )
  }

  return (
    <Banner kind="info" className="mt-12 mb-0">
      {statement.map((p, i) => {
        let node: ReactNode = p.t
        if (p.a !== undefined) node = <Link href={p.a}>{node}</Link>
        if (p.b === true) node = <strong className="font-semibold text-fg">{node}</strong>
        return <Fragment key={i}>{node}</Fragment>
      })}
    </Banner>
  )
}
