"use client"

import { useRef, type ReactNode } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils/cn"

type Props = {
  children: ReactNode
  strength?: number
  className?: string
  "data-cursor"?: string
}

export function MagneticButton({
  children,
  strength = 0.3,
  className,
  ...props
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduce = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 350, damping: 20 })
  const springY = useSpring(y, { stiffness: 350, damping: 20 })

  const onMove = (e: React.PointerEvent) => {
    if (shouldReduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={shouldReduce ? {} : { x: springX, y: springY }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("inline-block", className)}
      data-cursor="magnetic"
      {...props}
    >
      {children}
    </motion.div>
  )
}
