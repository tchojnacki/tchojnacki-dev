import { useEffect, useRef } from "react"

export function useAnimationFrame(callback: (deltaTimeSeconds: number) => void, active = true) {
  const requestIdRef = useRef<number | null>(null)
  const lastTimestampRef = useRef<number | null>(null)

  useEffect(() => {
    if (!active) return

    function animationFrame(timestamp: number) {
      callback((timestamp - (lastTimestampRef.current ?? timestamp)) / 1000)
      lastTimestampRef.current = timestamp
      requestIdRef.current = requestAnimationFrame(animationFrame)
    }

    requestIdRef.current = requestAnimationFrame(animationFrame)
    return () => {
      cancelAnimationFrame(requestIdRef.current!)
      lastTimestampRef.current = null
    }
  }, [callback, active])
}
