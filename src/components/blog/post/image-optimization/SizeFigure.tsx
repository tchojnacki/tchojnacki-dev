const text = "fill-fg-muted text-sm"
const tick = `${text} tabular-nums`
const line = "stroke-line fill-none"
const total = "fill-chart-1"
const initialLoad = "fill-chart-2"

export default function SizeFigure() {
  return (
    <figure
      className="my-8 rounded-lg border border-line bg-surface p-4"
      aria-labelledby="size-chart-title"
    >
      <svg viewBox="0 0 800 380" role="img" aria-labelledby="size-chart-title">
        <title id="size-chart-title">Size chart for image optimization.</title>
        <path d="M 60 10 L 790 10" className={line} />
        <path d="M 60 90 L 790 90" className={line} />
        <path d="M 60 169 L 790 169" className={line} />
        <path d="M 60 248 L 790 248" className={line} />
        <path d="M 60 327 L 790 327" className="fill-none stroke-fg-subtle" />
        <text x="23" y="168" textAnchor="middle" transform="rotate(270 23 168)" className={text}>
          Image size [MB]
        </text>
        <rect x="155" y="43" width="66" height="284" className={total} />
        <rect x="520" y="307" width="66" height="20" className={total} />
        <rect x="264" y="43" width="66" height="284" className={initialLoad} />
        <rect x="629" y="324" width="66" height="3" className={initialLoad} />
        <rect x="327" y="366" width="12" height="12" rx="6" ry="6" className={total} />
        <text x="346" y="377" className={text}>
          Total
        </text>
        <rect x="425" y="366" width="12" height="12" rx="6" ry="6" className={initialLoad} />
        <text x="444" y="377" className={text}>
          Initial-load
        </text>
        <text x="243" y="345" textAnchor="middle" className={text}>
          Before
        </text>
        <text x="608" y="345" textAnchor="middle" className={text}>
          After
        </text>
        <text x="55" y="330" textAnchor="end" className={tick}>
          0
        </text>
        <text x="55" y="251" textAnchor="end" className={tick}>
          10
        </text>
        <text x="55" y="172" textAnchor="end" className={tick}>
          20
        </text>
        <text x="55" y="93" textAnchor="end" className={tick}>
          30
        </text>
        <text x="55" y="14" textAnchor="end" className={tick}>
          40
        </text>
      </svg>
    </figure>
  )
}
