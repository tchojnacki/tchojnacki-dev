function opensInNewTab(href: string) {
  return (!href.startsWith("/") && !href.startsWith("#")) || href.endsWith(".pdf")
}

export function linkAttrs({ href }: { href: string }) {
  return opensInNewTab(href) ? { target: "_blank", rel: "noreferrer" } : {}
}

export function newTabHint({ href }: { href: string }) {
  if (!opensInNewTab(href)) return null
  return href.endsWith(".pdf") ? "(PDF, opens in new tab)" : "(opens in new tab)"
}
