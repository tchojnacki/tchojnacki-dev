import { buttonClass } from "~/lib/button"

type ButtonProps = { text: string; onClick: () => void; disabled?: boolean }

export default function Button({ text, onClick, disabled = false }: ButtonProps) {
  return (
    <button
      type="button"
      className={buttonClass({
        variant: "outline",
        className: "bg-surface font-sans disabled:pointer-events-none disabled:opacity-50",
      })}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  )
}
