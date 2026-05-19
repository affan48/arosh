"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function PlaceholderHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)
  const shouldReduce = useReducedMotion()

  useEffect(() => {
    if (shouldReduce || !imgRef.current || !sectionRef.current) return

    const ctx = gsap.context(() => {
      // Image wrapper is 140% tall, offset -20% above section.
      // Moving yPercent 14 = 14% of 140vh ≈ 19.6vh — stays within the 20vh top buffer.
      gsap.to(imgRef.current, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
    })

    return () => ctx.revert()
  }, [shouldReduce])

  return (
    <section
      ref={sectionRef}
      className="relative h-[100dvh] min-h-[600px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Parallax background — oversized so movement never reveals a gap */}
      <div
        ref={imgRef}
        className="absolute left-0 right-0 will-change-transform"
        style={{ top: "-20%", height: "140%" }}
      >
        <Image
          src="/BG.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          aria-hidden="true"
        />
      </div>

      {/* Dark scrim */}
      <div className="absolute inset-0 bg-ink/50" aria-hidden="true" />

      {/* Content — Framer Motion entrance stagger */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.p
          initial={shouldReduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="text-label text-cream/50 mb-6 tracking-[0.2em]"
        >
          AROOSH COSMETICS
        </motion.p>

        <h1 className="text-display-xl font-display font-bold tracking-[-0.04em] leading-[0.92]">
          <motion.span
            initial={shouldReduce ? false : { opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
            className="block text-cream"
          >
            Rare Beauty.
          </motion.span>
          <motion.span
            initial={shouldReduce ? false : { opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
            className="block text-lime"
          >
            Delivered.
          </motion.span>
        </h1>

        <motion.p
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.7, ease: "easeOut" }}
          className="font-editorial text-xl italic text-cream/70 mt-6 max-w-md"
        >
          Pakistan&apos;s destination for premium imported beauty.
        </motion.p>

        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.6, ease: "easeOut" }}
        >
          <Link
            href="/shop"
            className="mt-10 inline-flex items-center gap-2 bg-lime text-ink text-label font-bold px-8 py-4 hover:bg-lime/90 transition-colors"
          >
            SHOP NOW →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
