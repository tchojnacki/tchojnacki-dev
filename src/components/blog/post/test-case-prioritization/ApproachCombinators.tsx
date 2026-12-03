const text = "fill-current"
const block = "fill-subtle stroke-fg-subtle stroke-2"
const combinator = "fill-accent-2-soft stroke-accent-2-text stroke-2"
const edge = "stroke-fg-subtle stroke-2 fill-none"

export default function ApproachCombinators() {
  return (
    <figure
      className="my-8 overflow-hidden rounded-lg border border-line bg-surface p-4"
      aria-labelledby="combinators-title"
    >
      <svg viewBox="0 0 600 200" role="img" aria-labelledby="combinators-title">
        <title id="combinators-title">
          Pipeline diagram showing basic blocks feeding into combinators.
        </title>

        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" className="fill-fg-subtle" />
          </marker>
        </defs>

        {/* Edges from void into basic blocks */}
        <line x1="0" y1="38" x2="50" y2="38" className={edge} markerEnd="url(#arrow)" />
        <line x1="0" y1="98" x2="50" y2="98" className={edge} markerEnd="url(#arrow)" />
        <line x1="0" y1="158" x2="50" y2="158" className={edge} markerEnd="url(#arrow)" />

        {/* Basic blocks: Recentness, Random, LOC */}
        <rect x="50" y="20" width="100" height="36" rx="4" className={block} />
        <text x="100" y="43" textAnchor="middle" fontSize="13" className={text}>
          Recentness
        </text>

        <rect x="50" y="80" width="100" height="36" rx="4" className={block} />
        <text x="100" y="103" textAnchor="middle" fontSize="13" className={text}>
          Random
        </text>

        <rect x="50" y="140" width="100" height="36" rx="4" className={block} />
        <text x="100" y="163" textAnchor="middle" fontSize="13" className={text}>
          LOC
        </text>

        {/* Edges: Recentness + Random -> Interpolator */}
        <line x1="150" y1="38" x2="240" y2="60" className={edge} markerEnd="url(#arrow)" />
        <line x1="150" y1="98" x2="240" y2="76" className={edge} markerEnd="url(#arrow)" />

        {/* Interpolator */}
        <rect x="240" y="50" width="120" height="36" rx="4" className={combinator} />
        <text x="300" y="73" textAnchor="middle" fontSize="13" className={text}>
          Interpolator
        </text>

        {/* Edges: Interpolator + LOC -> Mixer */}
        <line x1="360" y1="68" x2="440" y2="110" className={edge} markerEnd="url(#arrow)" />
        <line x1="150" y1="158" x2="440" y2="126" className={edge} markerEnd="url(#arrow)" />

        {/* Mixer */}
        <rect x="440" y="100" width="100" height="36" rx="4" className={combinator} />
        <text x="490" y="123" textAnchor="middle" fontSize="13" className={text}>
          Mixer
        </text>

        {/* Edge: Mixer -> void */}
        <line x1="540" y1="118" x2="600" y2="118" className={edge} markerEnd="url(#arrow)" />
      </svg>
    </figure>
  )
}
