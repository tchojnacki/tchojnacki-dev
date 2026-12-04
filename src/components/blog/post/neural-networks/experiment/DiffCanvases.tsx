import { useEffect, useId, useRef } from "react"

import { lerp } from "~/lib/math"

import type { Model } from "./domain"

type DiffCanvasesProps = { model: Model; losses: number[] }

export default function DiffCanvases({ model, losses }: DiffCanvasesProps) {
  const realCanvasRef = useRef<HTMLCanvasElement>(null)
  const predCanvasRef = useRef<HTMLCanvasElement>(null)
  const lossCanvasRef = useRef<HTMLCanvasElement>(null)

  const realId = useId()
  const predId = useId()
  const lossId = useId()

  useEffect(() => {
    const realCtx = realCanvasRef.current!.getContext("2d")!
    const predCtx = predCanvasRef.current!.getContext("2d")!
    const lossCtx = lossCanvasRef.current!.getContext("2d")!

    for (let px = 0; px < 100; px++) {
      for (let py = 0; py < 100; py++) {
        const x1 = lerp(px + 0.5, [0, 100], [-1, 1])
        const x2 = lerp(py + 0.5, [0, 100], [-1, 1])

        const real = Math.hypot(x1, x2) - 0.5
        const pred = model.predict([x1, x2])
        const loss = Math.abs(real - pred)

        realCtx.fillStyle = `hsl(0  0% ${lerp(real, [-0.5, 0.5], [100, 0])}%)`
        realCtx.fillRect(px, py, 1, 1)

        predCtx.fillStyle = `hsl(0  0% ${lerp(pred, [-0.5, 0.5], [100, 0])}%)`
        predCtx.fillRect(px, py, 1, 1)

        /* teal (p-500) for no loss, coral (s-500) for full loss */
        lossCtx.fillStyle = `rgb(${lerp(loss, [0, 1], [0, 255])}, ${lerp(loss, [0, 1], [188, 127])}, ${lerp(loss, [0, 1], [173, 14])})`
        lossCtx.fillRect(px, py, 1, 1)
      }
    }
  }, [model, losses])

  return (
    <>
      <figure>
        <canvas
          width="100"
          height="100"
          className="w-full rounded-lg border border-line"
          ref={realCanvasRef}
          aria-labelledby={realId}
        />
        <figcaption className="mt-2 text-center text-sm text-fg-subtle" id={realId}>
          Real
        </figcaption>
      </figure>
      <figure>
        <canvas
          width="100"
          height="100"
          className="w-full rounded-lg border border-line"
          ref={predCanvasRef}
          aria-labelledby={predId}
        />
        <figcaption className="mt-2 text-center text-sm text-fg-subtle" id={predId}>
          Predicted
        </figcaption>
      </figure>
      <figure>
        <canvas
          width="100"
          height="100"
          className="w-full rounded-lg border border-line"
          ref={lossCanvasRef}
          aria-labelledby={lossId}
        />
        <figcaption className="mt-2 text-center text-sm text-fg-subtle" id={lossId}>
          Difference
        </figcaption>
      </figure>
    </>
  )
}
