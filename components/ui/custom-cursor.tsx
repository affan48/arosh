"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

export function CustomCursor() {
  const [mounted, setMounted] = useState(false)
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const ringScale = useRef(1)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    /* Hide on touch devices */
    if (window.matchMedia("(pointer: coarse)").matches) return

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return

    ring.style.opacity = "1"
    dot.style.opacity = "1"

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }

      /* Dot follows exactly */
      dot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`

      /* Cursor state from nearest data-cursor ancestor */
      const target = (e.target as Element)?.closest("[data-cursor]")
      const state = target?.getAttribute("data-cursor") ?? "default"

      ring.dataset.state = state
      dot.dataset.state = state
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      // Lerp position
      ringPos.current.x = lerp(ringPos.current.x, mouse.current.x, 0.12)
      ringPos.current.y = lerp(ringPos.current.y, mouse.current.y, 0.12)

      // Lerp scale factor based on current state
      let targetScale = 1
      const state = ring.dataset.state ?? "default"
      if (state === "link") {
        targetScale = 1.5
      } else if (state === "magnetic") {
        targetScale = 0
      }

      ringScale.current = lerp(ringScale.current, targetScale, 0.15)

      // Apply unified transform (translate + scale)
      ring.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px) scale(${ringScale.current})`
      
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    window.addEventListener("mousemove", onMove, { passive: true })

    return () => {
      window.removeEventListener("mousemove", onMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [mounted])

  if (!mounted) return null

  return createPortal(
    <>
      {/* Lagged ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none z-[9999] h-10 w-10 rounded-full border border-ink opacity-0 data-[state=link]:border-lime"
        style={{ 
          position: "fixed",
          top: 0,
          left: 0,
          mixBlendMode: "multiply",
          willChange: "transform",
          transition: "width 200ms ease, height 200ms ease, border-color 200ms ease, background-color 200ms ease, opacity 200ms ease"
        }}
      />
      {/* Exact dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none z-[9999] h-2 w-2 rounded-full bg-ink opacity-0 data-[state=link]:bg-lime"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          willChange: "transform",
          transition: "background-color 200ms ease, opacity 200ms ease"
        }}
      />
    </>,
    document.body
  )
}
