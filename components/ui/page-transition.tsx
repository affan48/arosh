"use client"

import { usePathname } from "next/navigation"
import { useRef, useEffect } from "react"
import { useAnimate, useReducedMotion, motion } from "framer-motion"

export function PageTransition() {
  const pathname = usePathname()
  const shouldReduce = useReducedMotion()
  const [curtain, animateCurtain] = useAnimate()
  const [label, animateLabel] = useAnimate()
  const isFirst = useRef(true)

  useEffect(() => {
    // Skip initial mount — only animate on actual navigation
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    if (shouldReduce) return

    async function run() {
      // Phase 1: curtain slides in from bottom (covers old page)
      await animateCurtain(curtain.current, { y: "0%" }, {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
      })
      // Wordmark fades in at peak
      animateLabel(label.current, { opacity: 1 }, { duration: 0.15 })

      // Brief hold so new page can hydrate under the curtain
      await new Promise((r) => setTimeout(r, 80))

      // Phase 2: curtain exits to the top (reveals new page)
      animateLabel(label.current, { opacity: 0 }, { duration: 0.15 })
      await animateCurtain(curtain.current, { y: "-100%" }, {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
      })

      // Reset off-screen bottom for next transition
      animateCurtain(curtain.current, { y: "100%" }, { duration: 0 })
      animateLabel(label.current, { opacity: 0 }, { duration: 0 })
    }

    run()
  }, [pathname, shouldReduce]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={curtain}
      className="fixed inset-0 z-[200] bg-ink pointer-events-none flex flex-col items-center justify-center gap-4"
      style={{ transform: "translateY(100%)" }}
      aria-hidden="true"
    >
      {/* Animated lime bar */}
      <motion.div
        className="w-8 h-px bg-lime"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
      <div ref={label} style={{ opacity: 0 }}>
        <span className="font-display font-bold text-cream/30 text-label tracking-[0.4em]">
          AROOSH COSMETICS
        </span>
      </div>
    </div>
  )
}
