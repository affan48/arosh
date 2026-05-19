"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion"

gsap.registerPlugin(ScrollTrigger)

const colVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.33, 1, 0.68, 1] as [number, number, number, number], delay: i * 0.09 },
  }),
}

const barVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: "easeOut", delay: 0.4 } },
}

const FOOTER_LINKS = [
  { heading: "Shop", links: [
    { href: "/shop", label: "All Products" },
    { href: "/collections/new-arrivals", label: "New Arrivals" },
    { href: "/collections/sale", label: "Sale" },
    { href: "/pre-order", label: "Pre-Order" },
  ]},
  { heading: "Company", links: [
    { href: "/about", label: "About Us" },
    { href: "/journal", label: "Journal" },
    { href: "/contact", label: "Contact" },
  ]},
  { heading: "Help", links: [
    { href: "/policies/shipping-policy", label: "Shipping" },
    { href: "/policies/refund-policy", label: "Returns" },
    { href: "/policies/privacy-policy", label: "Privacy Policy" },
    { href: "/policies/terms-of-service", label: "Terms" },
  ]},
]

export function SiteFooter() {
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const shouldReduce = useReducedMotion()
  const isInView = useInView(gridRef, { once: true, amount: 0.15 })

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReduced || !wordmarkRef.current || !footerRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "center 60%",
            scrub: 1.5,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="relative bg-ink text-cream overflow-hidden">
      {/* Background image */}
      <Image
        src="/footer.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-20"
        aria-hidden="true"
      />
      {/* All content above the bg image */}
      <div className="relative z-10">
      {/* Main footer content */}
      <div ref={gridRef} className="max-w-[1440px] mx-auto px-6 md:px-10 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand */}
        <motion.div
          className="col-span-2 md:col-span-1"
          custom={0}
          variants={colVariants}
          initial="hidden"
          animate={!shouldReduce && isInView ? "show" : shouldReduce ? "show" : "hidden"}
        >
          <p className="text-label text-cream/40 mb-4">AROOSH COSMETICS</p>
          <p className="text-sm text-cream/60 max-w-xs leading-relaxed">
            Pakistan&apos;s destination for premium imported beauty. Dior,
            Charlotte Tilbury, NARS, Rare Beauty and more — delivered to your door.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="text-label text-cream/40 hover:text-lime transition-colors" data-cursor="link">IG</a>
            <a href="#" className="text-label text-cream/40 hover:text-lime transition-colors" data-cursor="link">TK</a>
            <a href="#" className="text-label text-cream/40 hover:text-lime transition-colors" data-cursor="link">WA</a>
          </div>
        </motion.div>

        {/* Nav columns */}
        {FOOTER_LINKS.map((col, i) => (
          <motion.div
            key={col.heading}
            custom={i + 1}
            variants={colVariants}
            initial="hidden"
            animate={!shouldReduce && isInView ? "show" : shouldReduce ? "show" : "hidden"}
          >
            <p className="text-label text-cream/30 mb-4">{col.heading}</p>
            <ul className="flex flex-col gap-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-cream transition-colors"
                    data-cursor="link"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Oversized wordmark */}
      <div
        ref={wordmarkRef}
        className="overflow-hidden select-none"
        aria-hidden="true"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <div className="px-4 md:px-6">
          <span className="block font-display font-bold text-cream/[0.07] leading-none whitespace-nowrap"
            style={{ fontSize: "clamp(8rem, 22vw, 20rem)", letterSpacing: "-0.04em" }}>
            AROOSH
          </span>
        </div>
      </div>

      {/* Bottom bar */}
      <motion.div
        variants={barVariants}
        initial="hidden"
        animate={!shouldReduce && isInView ? "show" : shouldReduce ? "show" : "hidden"}
        className="max-w-[1440px] mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 border-t border-cream/10"
      >
        <p className="text-label text-cream/30">
          © {new Date().getFullYear()} Aroosh Cosmetics. All rights reserved.
        </p>
        <p className="text-label text-cream/20">Cash on Delivery · Safepay · Karachi, PK</p>
      </motion.div>
      </div>{/* end z-10 */}
    </footer>
  )
}
