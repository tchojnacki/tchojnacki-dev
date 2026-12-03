import { Fragment } from "react"

interface CiteProps {
  ordinal: number | number[]
}

export default function Cite({ ordinal }: CiteProps) {
  const numbers = Array.isArray(ordinal) ? ordinal : [ordinal]

  return (
    <>
      &nbsp;
      {numbers.map((n, i) => (
        <Fragment key={n}>
          <a
            href={`#cite-${n}`}
            aria-label={`Source ${n}`}
            className="rounded-md bg-accent-text/10 px-1 py-0.5 text-[0.8125em] font-semibold text-accent-text tabular-nums hover:bg-accent hover:text-on-accent"
          >
            [{n}]
          </a>
          {i === numbers.length - 1 ? null : <>&nbsp;</>}
        </Fragment>
      ))}
    </>
  )
}
