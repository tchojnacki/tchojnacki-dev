import { useEffect, useState } from "react"

export function useIsHydrated() {
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setIsHydrated(true)
    })

    return () => {
      cancelAnimationFrame(id)
    }
  }, [])

  return isHydrated
}
