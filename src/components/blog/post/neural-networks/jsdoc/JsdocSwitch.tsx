import { useStore } from "@nanostores/react"
import { useId } from "react"

import { isJsdocShown } from "./store"

export default function JsdocSwitch() {
  const id = useId()
  const $isJsdocShown = useStore(isJsdocShown)

  return (
    <label
      htmlFor={id}
      className="my-6 flex items-center justify-center gap-2 text-sm text-fg-muted"
    >
      <input
        type="checkbox"
        className="size-4 accent-accent"
        id={id}
        name={id}
        checked={$isJsdocShown}
        autoComplete="off"
        onChange={e => {
          isJsdocShown.set(e.currentTarget.checked)
        }}
      />
      Enable JSDoc type annotations in code snippets.
    </label>
  )
}
