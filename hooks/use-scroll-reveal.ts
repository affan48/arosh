"use client"

import { useRef } from "react"
import { useInView, type Variant, type Transition, type BezierDefinition } from "framer-motion"

type Options = {
  threshold?: number
  once?: boolean
  delay?: number
}

type ScrollRevealReturn = {
  ref: React.RefObject<HTMLElement | null>
  isInView: boolean
  variants: { hidden: Variant; visible: Variant }
  containerVariants: { hidden: Variant; visible: Variant }
  transition: Transition
}

const EASE: BezierDefinition = [0.33, 1, 0.68, 1]

export function useScrollReveal(options: Options = {}): ScrollRevealReturn {
  const { threshold = 0.15, once = true, delay = 0 } = options

  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once, amount: threshold })

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  }

  const transition: Transition = {
    duration: 0.5,
    ease: EASE,
    delay,
  }

  return { ref, isInView, variants, containerVariants, transition }
}
