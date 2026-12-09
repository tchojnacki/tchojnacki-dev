import { clsx } from "clsx"

type ButtonVariant = "primary" | "outline"
type ButtonSize = "md" | "lg"

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent shadow-xs not-disabled:hover:bg-accent-hover",
  outline:
    "border border-line text-fg not-disabled:hover:border-line-strong not-disabled:hover:bg-subtle",
}

const sizeClasses: Record<ButtonSize, Record<ButtonVariant, string>> = {
  md: { primary: "h-9 px-4", outline: "h-9 px-3" },
  lg: { primary: "h-11 px-5", outline: "h-11 px-5" },
}

interface ButtonClassOptions {
  variant: ButtonVariant
  size?: ButtonSize
  className?: string | undefined
}

type IconButtonSize = "sm" | "md" | "lg"
type IconButtonTone = "muted" | "fg"

const iconSizeClasses: Record<IconButtonSize, string> = {
  sm: "size-9",
  md: "size-10",
  lg: "size-11",
}

const iconToneClasses: Record<IconButtonTone, string> = {
  muted: "text-fg-muted not-disabled:hover:text-fg",
  fg: "text-fg not-disabled:hover:text-accent-text",
}

interface IconButtonClassOptions {
  size: IconButtonSize
  tone: IconButtonTone
  className?: string | undefined
}

export function iconButtonClass({ size, tone, className }: IconButtonClassOptions) {
  return clsx(
    "grid place-items-center rounded-lg disabled:cursor-wait not-disabled:hover:bg-subtle",
    iconSizeClasses[size],
    iconToneClasses[tone],
    className,
  )
}

export function buttonClass({ variant, size = "md", className }: ButtonClassOptions) {
  return clsx(
    "inline-flex items-center gap-2 rounded-lg text-sm font-medium disabled:cursor-wait",
    sizeClasses[size][variant],
    variantClasses[variant],
    className,
  )
}
