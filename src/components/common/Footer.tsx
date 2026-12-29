import { routes } from "~/consts/routes"
import { github, gitlab, linkedin, resume } from "~/consts/socials"

import Anchor from "./Anchor"

const groups = [
  {
    heading: "Site",
    links: [routes.about, routes.projects, routes.research, routes.blog],
  },
  {
    heading: "Elsewhere",
    links: [resume, linkedin, github, gitlab],
  },
  {
    heading: "More",
    links: [
      routes.sitemap,
      routes.rss,
      { href: "https://github.com/tchojnacki/tchojnacki-dev", label: "Source & Issues" },
    ],
  },
]

interface FooterProps {
  year?: number
}

export default function Footer({ year = new Date().getFullYear() }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-line bg-band">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-3 gap-8 px-6 py-12 sm:grid-cols-[1fr_auto_auto_auto] sm:gap-16">
        <div className="col-span-full flex flex-col gap-1 text-sm sm:col-span-1">
          <p className="text-fg-muted">
            &copy; {year} <span className="font-medium text-fg">Tomasz&nbsp;Chojnacki</span>
          </p>
          <p className="text-fg-subtle">NIP: 8863041925</p>
        </div>
        {groups.map(({ heading, links }) => (
          <nav key={heading} aria-label={heading}>
            <p className="text-sm font-medium text-fg">{heading}</p>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              {links.map(link => (
                <li key={link.href}>
                  <Anchor href={link.href} className="text-fg-muted hover:text-accent-text">
                    {link.label}
                  </Anchor>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  )
}
