import Link from "~/components/common/Link"

interface SourcesProps {
  sources: { href: string; title: string }[]
}

export default function Sources({ sources }: SourcesProps) {
  return (
    <section aria-label="Sources" className="mt-12 border-t border-line pt-6 text-sm text-fg-muted">
      <ol className="space-y-2 pl-8 [counter-reset:cite]">
        {sources.map((s, i) => (
          <li
            key={s.href}
            id={`cite-${i + 1}`}
            className="[counter-increment:cite] marker:text-fg-subtle marker:[content:'['_counter(cite)_']_']"
          >
            <Link href={s.href}>{s.title}</Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
