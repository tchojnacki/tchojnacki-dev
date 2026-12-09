import { buttonClass } from "~/lib/button"

type ParamSelectProps<T> = {
  options: T[]
  current: T
  setCurrent: (t: T) => void
  serialize: (t: T) => string
  deserialize: (s: string) => T
  label: string
  display?: (t: T) => string
  onChange?: (t: T) => void
  disabled?: boolean
}

export default function Select<T>({
  options,
  current,
  setCurrent,
  serialize,
  deserialize,
  label,
  display = serialize,
  onChange,
  disabled = false,
}: ParamSelectProps<T>) {
  return (
    <select
      className={buttonClass({
        variant: "outline",
        className: "bg-surface font-sans disabled:pointer-events-none disabled:opacity-50",
      })}
      autoComplete="off"
      value={serialize(current)}
      onChange={e => {
        const value = deserialize(e.currentTarget.value)
        onChange?.(value)
        setCurrent(value)
      }}
      disabled={disabled}
      aria-label={label}
    >
      {options.map(o => (
        <option key={serialize(o)} value={serialize(o)}>
          {display(o)}
        </option>
      ))}
    </select>
  )
}
