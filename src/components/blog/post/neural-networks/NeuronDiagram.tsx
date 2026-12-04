import { Fragment } from "react"

const nodeClass = "fill-subtle stroke-fg-subtle stroke-[0.5]"
const edgeClass = "fill-none stroke-fg-subtle stroke-[0.5]"
const textClass = "fill-current [text-anchor:middle] [dominant-baseline:middle]"

export default function NeuronDiagram() {
  return (
    <figure
      className="my-8 rounded-lg border border-line bg-surface p-4"
      aria-labelledby="neuron-diagram-title"
    >
      <svg viewBox="-100 -50 200 100" role="img" aria-labelledby="neuron-diagram-title">
        <title id="neuron-diagram-title">A diagram of an artificial neuron.</title>
        <circle cx="0" cy="0" r="10" className={nodeClass} />
        <text x="0" y="0" className={textClass} fontSize="8">
          ∑
        </text>

        <path d="M 10 0 L 35 0" className={edgeClass} />

        <circle cx="40" cy="0" r="5" className={nodeClass} />
        <text x="40" y="0" className={textClass} fontSize="6">
          σ
        </text>

        <path d="M 45 0 L 70 0" className={edgeClass} />
        <text x="65" y="-5" className={textClass} fontSize="6">
          y
        </text>

        {[-30, -10, 10, 30].map((cy, i) => (
          <Fragment key={i}>
            <path d={`M -70 ${cy} L -45 ${cy}`} className={edgeClass} />
            <text x="-65" y={cy - 5} className={textClass} fontSize="6">
              x
              <tspan fontSize="3" dy="2">
                {i + 1}
              </tspan>
            </text>
            <circle cx="-40" cy={cy} r="5" className={nodeClass} />
            <path d={`M -35 ${cy} L -10 0`} className={edgeClass} />
            <text x="-40" y={cy} className={textClass} fontSize="6">
              w
              <tspan fontSize="3" dy="2">
                {i + 1}
              </tspan>
            </text>
          </Fragment>
        ))}
      </svg>
    </figure>
  )
}
