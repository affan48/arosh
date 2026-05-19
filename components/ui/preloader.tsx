"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const LETTERS = "AROOSH".split("")
const PRELOADER_DURATION = 1800

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false
    return (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !sessionStorage.getItem("aroosh_preloader_shown")
    )
  })

  useEffect(() => {
    if (!visible) return

    document.body.style.overflow = "hidden"

    const timeout = window.setTimeout(() => {
      document.body.style.overflow = ""
      sessionStorage.setItem("aroosh_preloader_shown", "1")
      setVisible(false)
    }, PRELOADER_DURATION)

    return () => {
      window.clearTimeout(timeout)
      document.body.style.overflow = ""
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-ink"
        >
          <div className="flex overflow-hidden" aria-hidden="true">
            {LETTERS.map((char, i) => (
              <motion.span
                key={i}
                data-letter
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.06,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="block text-display-xl font-display font-bold tracking-[-0.04em] text-cream leading-none"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
