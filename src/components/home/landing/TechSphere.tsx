import { useIsHydrated, usePrefersReducedMotion, useTechSphere } from "~/hooks"
import { cn } from "~/lib/cn"

interface TechSphereProps {
  skillNames: string[]
}

export default function TechSphere({ skillNames }: TechSphereProps) {
  const isHydrated = useIsHydrated()
  const prefersReducedMotion = usePrefersReducedMotion()

  const { canvasRef, canvasSize, pixelRatio, handlers } = useTechSphere({
    skillNames,
    prefersReducedMotion,
  })

  return (
    <canvas
      role="presentation"
      className={cn(
        "cursor-grab touch-pan-y select-none active:cursor-grabbing",
        "transition-[opacity,scale] ease-out will-change-[opacity,scale] motion-safe:duration-500",
        isHydrated ? "scale-100 opacity-100" : "scale-0 opacity-0",
      )}
      ref={canvasRef}
      width={Math.round(canvasSize * pixelRatio)}
      height={Math.round(canvasSize * pixelRatio)}
      style={{ width: canvasSize, height: canvasSize }}
      {...handlers}
    />
  )
}
