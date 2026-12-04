import { Fragment, useState, type PropsWithChildren } from "react"

import ObjectTree from "~/components/blog/post/ObjectTree"
import { lerp } from "~/lib/math"
import { cpuBoundLoop } from "~/lib/perf"

import Button from "./Button"
import DiffCanvases from "./DiffCanvases"
import { Network } from "./domain"
import LossFigure from "./LossFigure"
import {
  batchOptions,
  defaultBatch,
  defaultEta,
  defaultLayer,
  etaOptions,
  layerOptions,
} from "./params"
import PromptBlock from "./PromptBlock"
import Select from "./Select"

export default function Experiment({ children }: PropsWithChildren) {
  const [layers, setLayers] = useState(defaultLayer)
  const [batch, setBatch] = useState(defaultBatch)
  const [eta, setEta] = useState(defaultEta)
  const [model, setModel] = useState(() => new Network(2, layers))

  const [losses, setLosses] = useState<number[]>([])
  const [progress, setProgress] = useState<number | null>(null)

  const disabled = progress !== null

  const run = async (times: number) => {
    setProgress(0)
    await cpuBoundLoop(times, t => {
      const X = []
      const y = []
      for (let i = 0; i < batch; i++) {
        const x0 = lerp(Math.random(), [0, 1], [-1, 1])
        const x1 = lerp(Math.random(), [0, 1], [-1, 1])
        X.push([x0, x1])
        y.push(Math.hypot(x0, x1) - 0.5)
      }
      const loss = model.fit(X, y, eta)
      setLosses(l => [...l, loss])
      setProgress(lerp(t + 1, [0, times], [0, 1]))
    })
    setProgress(null)
  }

  const reset = () => {
    setModel(new Network(2, layers))
    setLosses([])
    setProgress(null)
  }

  return (
    <figure
      aria-label="The interactive neural network experiment."
      className="my-8 rounded-xl border border-line bg-surface p-4"
    >
      <PromptBlock>
        const model = new Network(2,{" "}
        <Select
          options={layerOptions}
          current={layers}
          setCurrent={l => {
            setLayers(l)
          }}
          serialize={JSON.stringify}
          deserialize={s => JSON.parse(s) as number[]}
          label="Network layer structure."
          display={l => `[${l.join(", ")}]`}
          onChange={l => {
            setModel(new Network(2, l))
            setLosses([])
          }}
          disabled={disabled}
        />
        ); <br className="mb-2 sm:hidden" />
        <Button text="Reset" onClick={reset} disabled={disabled} />
      </PromptBlock>
      <ObjectTree name="model" value={model} />
      {children}
      <PromptBlock>
        learn(
        <Select
          options={batchOptions}
          current={batch}
          setCurrent={setBatch}
          serialize={String}
          deserialize={Number.parseInt}
          label="Batch size for training."
          disabled={disabled}
        />
        ,{" "}
        <Select
          options={etaOptions}
          current={eta}
          setCurrent={setEta}
          serialize={e => e.toFixed(3)}
          deserialize={Number.parseFloat}
          label="Learning rate for training."
          display={String}
          disabled={disabled}
        />
        );
        <br className="mb-2 sm:hidden" />
        {[1, 10, 100].map(n => (
          <Fragment key={n}>
            {" "}
            <Button
              text={`Run ×${n}`}
              onClick={() => {
                void run(n)
              }}
              disabled={disabled}
            />
          </Fragment>
        ))}
      </PromptBlock>
      <progress
        value={progress ?? 1}
        max={1}
        className="my-4 block h-2 w-full appearance-none overflow-hidden rounded-full bg-subtle [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-subtle [&::-webkit-progress-value]:bg-accent"
        aria-label="Network training progress."
      />
      <div className="mt-4 grid grid-cols-2 gap-4 *:w-full sm:grid-cols-4 sm:gap-3">
        <DiffCanvases model={model} losses={losses} />
        <LossFigure losses={losses} />
      </div>
    </figure>
  )
}
