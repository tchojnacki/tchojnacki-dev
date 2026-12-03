import { clamp } from "es-toolkit"

import Chart from "~/components/blog/post/Chart"
import { lerp } from "~/lib/math"

type LossFigureProps = { losses: number[] }

export default function LossFigure({ losses }: LossFigureProps) {
  const clamped = losses.map(l => clamp(l, 0, 1))
  const max = Math.max(...clamped)
  const data = clamped.map(
    (l, i) => [lerp(i, [0, clamped.length - 1], [0, 1]), l / max] as [number, number],
  )

  const loss = clamped.at(-1)

  return (
    <figure>
      <Chart
        elements={[
          { type: "axes", lineWidth: 0.02 },
          { type: "path", color: "secondary", data },
        ]}
      />
      <figcaption className="mt-2 text-center text-sm text-fg-subtle tabular-nums">
        Loss{loss === undefined ? null : ` = ${loss.toFixed(5)}`}
      </figcaption>
    </figure>
  )
}
