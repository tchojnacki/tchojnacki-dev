import { Fragment } from "react"

type SeriesColor = "primary" | "secondary"

const fillColors = {
  primary: "fill-chart-1 stroke-none",
  secondary: "fill-chart-2 stroke-none",
}

const strokeColors = {
  primary: "stroke-chart-1 fill-none",
  secondary: "stroke-chart-2 fill-none",
}

type ChartElement =
  | { type: "axes"; tickSize?: number; lineWidth?: number }
  | { type: "scatter"; color: SeriesColor; data?: [number, number][]; radius?: number }
  | {
      type: "line"
      color: SeriesColor
      start: [number, number]
      end: [number, number]
      lineWidth?: number
    }
  | { type: "path"; color: SeriesColor; data?: [number, number][]; lineWidth?: number }

type ChartProps = {
  title?: string
  xMin?: number
  xMax?: number
  yMin?: number
  yMax?: number
  defaultLineWidth?: number
  defaultRadius?: number
  padding?: number
  elements?: ChartElement[]
}

export default function Chart({
  title,
  xMin = 0,
  xMax = 1,
  yMin = 0,
  yMax = 1,
  defaultLineWidth = 0.01,
  defaultRadius = 0.05,
  padding = 0.05,
  elements = [],
}: ChartProps) {
  const xSpan = xMax - xMin
  const ySpan = yMax - yMin
  const xPad = xSpan * padding
  const yPad = ySpan * padding

  return (
    <svg
      viewBox={`${xMin - xPad} ${yMin - yPad} ${xSpan + 2 * xPad} ${ySpan + 2 * yPad}`}
      className="-scale-y-100 rounded-lg border border-line bg-surface"
      {...(title === undefined ? { "aria-hidden": true } : { role: "img" })}
    >
      {title !== undefined && <title>{title}</title>}
      {elements.map((element, fi) => {
        switch (element.type) {
          case "axes": {
            const { tickSize = 0, lineWidth = defaultLineWidth } = element
            const props = {
              className: "stroke-fg-subtle fill-none",
              strokeWidth: String(lineWidth),
            }
            return (
              <Fragment key={fi}>
                <line x1={String(xMin)} y1="0" x2={String(xMax)} y2="0" {...props} />
                <line x1="0" y1={String(yMin)} x2="0" y2={String(yMax)} {...props} />
                {tickSize > 0 ? (
                  <>
                    <line x1={String(-tickSize)} y1="-1" x2={String(tickSize)} y2="-1" {...props} />
                    <line x1={String(-tickSize)} y1="1" x2={String(tickSize)} y2="1" {...props} />
                    <line x1="-1" y1={String(-tickSize)} x2="-1" y2={String(tickSize)} {...props} />
                    <line x1="1" y1={String(-tickSize)} x2="1" y2={String(tickSize)} {...props} />
                  </>
                ) : null}
              </Fragment>
            )
          }
          case "scatter": {
            const { color, data = [], radius = defaultRadius } = element
            return (
              <Fragment key={fi}>
                {data.map(([x, y], i) => (
                  <circle
                    key={i}
                    cx={String(x)}
                    cy={String(y)}
                    r={String(radius)}
                    className={fillColors[color]}
                  />
                ))}
              </Fragment>
            )
          }
          case "line": {
            const { color, start, end, lineWidth = defaultLineWidth } = element
            const [x1, y1] = start
            const [x2, y2] = end
            return (
              <line
                key={fi}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                strokeWidth={String(lineWidth)}
                className={strokeColors[color]}
              />
            )
          }
          case "path": {
            const { color, data = [], lineWidth = defaultLineWidth } = element
            return (
              <path
                key={fi}
                d={data.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ")}
                strokeWidth={lineWidth}
                className={strokeColors[color]}
              />
            )
          }
        }
      })}
    </svg>
  )
}
