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

export function formatYearMonth(yearMonth: string): string {
  return new Date(`${yearMonth}-01`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

/** both months are included */
export function formatDuration(start: string, end: string): string {
  const [from, to] = [new Date(`${start}-01`), new Date(`${end}-01`)]
  const years = to.getUTCFullYear() - from.getUTCFullYear()
  const months = years * 12 + to.getUTCMonth() - from.getUTCMonth() + 1
  const [value, unit] = months < 10 ? [months, "month"] : [Math.round(months / 6) / 2, "year"]
  return `${value} ${unit}${value === 1 ? "" : "s"}`
}
