import { IconCertificate, IconFileText } from "@tabler/icons-react"

import ActionLinks from "~/components/common/ActionLinks"

interface PaperLinksProps {
  links: { href: string; label: string; qualifier?: string }[]
}

export default function PaperLinks({ links }: PaperLinksProps) {
  return (
    <ActionLinks
      className="my-6"
      links={links.map((link, i) => ({ ...link, Icon: i === 0 ? IconCertificate : IconFileText }))}
    />
  )
}
