import { Fragment } from "react"

import Link from "~/components/common/Link"
import type { PeerReview } from "~/consts/peerReviews"
import { cn } from "~/lib/cn"

import EntryHeader from "./EntryHeader"
import Keywords from "./Keywords"

interface PeerReviewListProps {
  reviews: PeerReview[]
  heading: number
  className?: string
}

export default function PeerReviewList({ reviews, heading, className }: PeerReviewListProps) {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {reviews.map(({ journal, publishers, date, keywords }, i) => (
        <li key={i} className="rounded-xl border border-line bg-surface px-6 py-4 shadow-xs">
          <EntryHeader
            heading={heading}
            title={
              <Link href={journal.href} quiet>
                {journal.name}
              </Link>
            }
            start={date}
            compact
          />
          <p className="mt-0.5 text-sm/6 text-fg-muted">
            {publishers.map(({ name, href }, j) => (
              <Fragment key={href}>
                {j > 0 && " and "}
                <Link href={href} quiet>
                  {name}
                </Link>
              </Fragment>
            ))}
          </p>
          <Keywords keywords={keywords} />
        </li>
      ))}
    </ul>
  )
}
