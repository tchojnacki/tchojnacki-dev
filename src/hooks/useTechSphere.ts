import { clamp } from "es-toolkit"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import type { PointerEvent } from "react"

import {
  DAMPING_FACTOR,
  findRotation,
  INITIAL_ROTATION_AXIS,
  INITIAL_ROTATION_SPEED,
  initialPositionsOf,
  pointerToSpherePoint,
  rotateAroundUnitVector,
  v2add,
  v2scale,
  v2sub,
  v3scale,
  worldToCamera,
  type Vec3D,
} from "~/lib/techSphere"

import { useAnimationFrame } from "./useAnimationFrame"
import { useParentSize } from "./useParentSize"

const FONT_SCALE = 0.05

function subscribeToPixelRatio() {
  return () => {}
}

type UseTechSphereParams = {
  skillNames: string[]
  prefersReducedMotion?: boolean
}

export function useTechSphere({ skillNames, prefersReducedMotion = false }: UseTechSphereParams) {
  const { width, height, childRef: canvasRef } = useParentSize<HTMLCanvasElement>()
  const canvasSize = clamp(Math.min(width, height) - 50, 200, 450)
  const pixelRatio = useSyncExternalStore(
    subscribeToPixelRatio,
    () => globalThis.devicePixelRatio,
    () => 1,
  )
  const projection = { canvasSize, cameraZ: 2 * canvasSize }
  const sphereRadius = canvasSize * 0.35
  const pointsRef = useRef(initialPositionsOf(skillNames))

  const hoverPosRef = useRef({ x: 0, y: 0 })
  const lastMoveTimestampRef = useRef(0)
  const dragStartPosRef = useRef<Vec3D | null>(null)
  const dragPixelsPerMsRef = useRef({ x: 0, y: 0 })
  const movementStateRef = useRef<"STABLE" | "DAMPING">("STABLE")

  const omegaRef = useRef(0)
  const thetaRef = useRef(0)
  const axisRef = useRef(INITIAL_ROTATION_AXIS)

  const [isVisible, setIsVisible] = useState(true)
  const styleRef = useRef<{ color: string; fontFamily: string } | null>(null)

  useEffect(() => {
    omegaRef.current = prefersReducedMotion ? 0 : INITIAL_ROTATION_SPEED
  }, [prefersReducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null) return
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      setIsVisible(entry!.isIntersecting)
    })
    intersectionObserver.observe(canvas)
    const themeObserver = new MutationObserver(() => {
      styleRef.current = null
    })
    themeObserver.observe(document.documentElement, { attributeFilter: ["class", "data-theme"] })
    return () => {
      intersectionObserver.disconnect()
      themeObserver.disconnect()
    }
  }, [canvasRef])

  useAnimationFrame(dt => {
    let epsilon: number
    switch (movementStateRef.current) {
      case "STABLE":
        epsilon = 0
        break
      case "DAMPING":
        epsilon = -DAMPING_FACTOR * omegaRef.current
        if (Math.abs(omegaRef.current) < 0.01) {
          pointsRef.current = pointsRef.current.map(({ item, position }) => ({
            item,
            position: rotateAroundUnitVector(position, axisRef.current, thetaRef.current),
          }))
          thetaRef.current = 0
          axisRef.current = INITIAL_ROTATION_AXIS
          omegaRef.current = prefersReducedMotion ? 0 : INITIAL_ROTATION_SPEED
          epsilon = 0
          movementStateRef.current = "STABLE"
        }
        break
    }

    omegaRef.current += epsilon * dt
    thetaRef.current += omegaRef.current * dt

    if (canvasRef.current === null) return
    const ctx = canvasRef.current.getContext("2d")
    if (ctx === null) return
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    ctx.clearRect(0, 0, canvasSize, canvasSize)

    if (styleRef.current === null) {
      const { color, fontFamily } = getComputedStyle(canvasRef.current)
      styleRef.current = { color, fontFamily }
    }
    const { color, fontFamily } = styleRef.current
    ctx.fillStyle = color
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.font = `${Math.ceil(canvasSize * FONT_SCALE)}px ${fontFamily}`

    for (const { item, position } of pointsRef.current) {
      const scaled = v3scale(position, sphereRadius)
      const rotated = rotateAroundUnitVector(scaled, axisRef.current, thetaRef.current)
      const projected = worldToCamera(rotated, projection)

      ctx.save()
      ctx.translate(projected.x, projected.y)
      ctx.scale(projected.scale, projected.scale)
      ctx.globalAlpha = (sphereRadius - rotated.z) / (2 * sphereRadius)
      ctx.fillText(item, 0, 0)
      ctx.restore()
    }
  }, isVisible)

  function handlePointerDown() {
    dragStartPosRef.current = pointerToSpherePoint(hoverPosRef.current, sphereRadius, projection)
    pointsRef.current = pointsRef.current.map(({ item, position }) => ({
      item,
      position: rotateAroundUnitVector(position, axisRef.current, thetaRef.current),
    }))
    omegaRef.current = 0
    thetaRef.current = 0
  }

  function handlePointerUp() {
    if (dragStartPosRef.current === null) return
    dragStartPosRef.current = null

    const before = pointerToSpherePoint(
      v2sub(hoverPosRef.current, v2scale(dragPixelsPerMsRef.current, 0.5)),
      sphereRadius,
      projection,
    )
    const after = pointerToSpherePoint(
      v2add(hoverPosRef.current, v2scale(dragPixelsPerMsRef.current, 0.5)),
      sphereRadius,
      projection,
    )

    const { theta } = findRotation(before, after)
    omegaRef.current = theta * 1000
    movementStateRef.current = "DAMPING"
  }

  function handlePointerMove(event: PointerEvent) {
    const now = Date.now()
    const deltaTime = now - lastMoveTimestampRef.current
    lastMoveTimestampRef.current = now

    const { offsetX, offsetY } = event.nativeEvent

    dragPixelsPerMsRef.current = {
      x: (offsetX - hoverPosRef.current.x) / deltaTime,
      y: (offsetY - hoverPosRef.current.y) / deltaTime,
    }

    hoverPosRef.current = { x: offsetX, y: offsetY }

    if (dragStartPosRef.current === null) return
    const end = pointerToSpherePoint(hoverPosRef.current, sphereRadius, projection)
    const { axis, theta } = findRotation(dragStartPosRef.current, end)
    axisRef.current = axis
    thetaRef.current = theta
  }

  return {
    canvasRef,
    canvasSize,
    pixelRatio,
    handlers: {
      onMouseDown: handlePointerDown,
      onTouchStart: handlePointerDown,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerUp,
      onPointerLeave: handlePointerUp,
      onPointerMove: handlePointerMove,
    },
  }
}
