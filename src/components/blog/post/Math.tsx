import katex from "katex"

import "katex/dist/katex.min.css"

interface MathProps {
  latex: string
  block?: boolean
}

export default function Math({ latex, block = false }: MathProps) {
  const html = { __html: katex.renderToString(latex, { throwOnError: false, displayMode: block }) }

  if (!block) return <span dangerouslySetInnerHTML={html} />

  return (
    <figure className="my-6 overflow-x-auto py-1 text-center">
      <span dangerouslySetInnerHTML={html} />
    </figure>
  )
}
