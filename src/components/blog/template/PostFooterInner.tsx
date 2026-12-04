import {
  IconBrandLinkedin,
  IconBrandReddit,
  IconBrandX,
  IconBrandYcombinator,
} from "@tabler/icons-react"

import Anchor from "~/components/common/Anchor"
import { routes } from "~/consts/routes"
import { iconButtonClass } from "~/lib/button"

interface PostFooterInnerProps {
  id: string
  url: string
}

export default function PostFooterInner({ id, url }: PostFooterInnerProps) {
  const socials = [
    { Icon: IconBrandX, name: "X", href: `https://x.com/intent/tweet?url=${url}` },
    {
      Icon: IconBrandLinkedin,
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite?url=${url}`,
    },
    { Icon: IconBrandReddit, name: "Reddit", href: `https://www.reddit.com/submit?url=${url}` },
    {
      Icon: IconBrandYcombinator,
      name: "Hacker News",
      href: `https://news.ycombinator.com/submitlink?u=${url}`,
    },
  ]

  const links = [
    {
      label: "Edit on GitHub",
      href: `https://github.com/tchojnacki/tchojnacki-dev/edit/main/src/content/posts/${id}.mdx`,
    },
    { label: "Subscribe via RSS", href: routes.rss.href },
  ]

  return (
    <footer className="mx-auto mt-12 box-content max-w-176 px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-8 pb-16 sm:pb-20">
        <ul aria-label="Share" className="-ml-2.5 flex gap-1">
          {socials.map(({ Icon, name, href }) => (
            <li key={name}>
              <Anchor
                href={href}
                aria-label={`Share on ${name}`}
                title={`Share on ${name}`}
                className={iconButtonClass({ size: "md", tone: "fg" })}
              >
                <Icon size={22} stroke={1.75} aria-hidden="true" />
              </Anchor>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map(link => (
            <li key={link.href}>
              <Anchor href={link.href} className="text-fg-muted hover:text-accent-text">
                {link.label}
              </Anchor>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
