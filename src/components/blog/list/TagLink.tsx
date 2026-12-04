interface TagLinkProps {
  tag: string
  count: number
  href?: string
}

export default function TagLink({ tag, count, href = `/tags/${tag}` }: TagLinkProps) {
  return (
    <a href={href} className="group font-medium text-accent-2-text">
      <span className="group-hover:underline">#{tag}</span>{" "}
      <span className="font-normal text-fg-subtle tabular-nums">({count})</span>
    </a>
  )
}
