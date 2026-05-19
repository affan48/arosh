"use client"

import { useRef } from "react"
import { useMotionValue, useSpring } from "framer-motion"
import { useReducedMotion } from "framer-motion"

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLElement>(null)
  const shouldReduce = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 350, damping: 20 })
  const springY = useSpring(y, { stiffness: 350, damping: 20 })

  const handlers = {
    onPointerMove: (e: React.PointerEvent) => {
      if (shouldReduce || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      x.set((e.clientX - cx) * strength)
      y.set((e.clientY - cy) * strength)
    },
    onPointerLeave: () => {
      x.set(0)
      y.set(0)
    },
  }

  return { ref, x: springX, y: springY, handlers }
}
