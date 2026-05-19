"use client"

import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils/cn"

type Props = {
  text: string
  splitBy?: "chars" | "words"
  className?: string
  wrapperClassName?: string
  staggerDelay?: number
  enterDelay?: number
  once?: boolean
}

export function SplitText({
  text,
  splitBy = "chars",
  className,
  wrapperClassName,
  staggerDelay = 0.06,
  enterDelay = 0,
  once = true,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once, amount: 0.3 })
  const shouldReduce = useReducedMotion()

  const items = splitBy === "chars" ? text.split("") : text.split(" ")

  return (
    <span
      ref={ref}
      className={cn("inline-flex flex-wrap", wrapperClassName)}
      aria-label={text}
    >
      {items.map((item, i) => (
        <span
          key={i}
          className="overflow-hidden inline-block"
          aria-hidden="true"
        >
          <motion.span
            className={cn("inline-block", className)}
            initial={shouldReduce ? false : { y: "100%", opacity: 0 }}
            animate={
              isInView || shouldReduce
                ? { y: "0%", opacity: 1 }
                : { y: "100%", opacity: 0 }
            }
            transition={{
              duration: 0.6,
              ease: [0.33, 1, 0.68, 1],
              delay: enterDelay + i * staggerDelay,
            }}
          >
            {item === " " ? " " : item}
            {splitBy === "words" && i < items.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
