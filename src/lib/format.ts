export function canonize(url: string): string {
  return url.replaceAll(/(^[/\\]+|[/\\]+$)/g, "")
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replaceAll(/[^a-z -_]/g, "")
    .replaceAll(/[ -_]+/g, "-")
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })
}
