import styles from "./TestCase.module.css"

export const CASE_HEIGHT_PX = 100
export const CASE_PX_PER_S = 100

type TestCaseProps = {
  name?: string | undefined
  x?: number
  y?: number
  delay?: number | undefined
  duration?: number | undefined
  fail?: boolean | undefined
}

export default function TestCase({
  name = "",
  x = 0,
  y = 0,
  delay = 0,
  duration = 1,
  fail = false,
}: TestCaseProps) {
  const d = { width: duration * CASE_PX_PER_S, height: CASE_HEIGHT_PX }
  return (
    <g
      transform={`translate(${x}, ${y})`}
      style={{
        "--width": `${d.width}px`,
        "--duration": `${duration}s`,
        "--delay": `${delay}s`,
      }}
      className="[--fail-color:color-mix(in_oklab,var(--chart-2)_45%,var(--surface))] [--pass-color:color-mix(in_oklab,var(--chart-1)_35%,var(--surface))] [--progress-color:var(--line-strong)]"
    >
      <rect {...d} className="fill-subtle" />
      <rect {...d} className={styles["animateTcpProgress"]} />
      <rect {...d} className={fail ? styles["animateTcpFail"] : styles["animateTcpPass"]} />
      <rect {...d} className="fill-transparent stroke-fg-subtle stroke-3" />
      <text
        x={d.width / 2}
        y={d.height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="24"
        className="fill-current"
      >
        {name}
      </text>
    </g>
  )
}
