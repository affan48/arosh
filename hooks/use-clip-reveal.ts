"use client"

import { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type Direction = "up" | "left" | "diagonal"

const clipStart: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  diagonal: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
}

const clipEnd: Record<Direction, string> = {
  up: "inset(0% 0% 0% 0%)",
  left: "inset(0% 0% 0% 0%)",
  diagonal: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
}

export function useClipReveal(direction: Direction = "up") {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: clipStart[direction], willChange: "clip-path" },
        {
          clipPath: clipEnd[direction],
          ease: "power3.inOut",
          duration: 1.2,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 40%",
            toggleActions: "play none none none",
          },
          onComplete: () => {
            el.style.willChange = "auto"
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [direction])

  return ref
}
