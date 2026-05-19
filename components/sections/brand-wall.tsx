"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const BRANDS = [
  { name: "Dior", handle: "dior" },
  { name: "Charlotte Tilbury", handle: "charlotte-tilbury" },
  { name: "NARS", handle: "nars" },
  { name: "Rare Beauty", handle: "rare-beauty" },
  { name: "e.l.f.", handle: "elf" },
  { name: "Maybelline", handle: "maybelline" },
  { name: "Sephora", handle: "sephora" },
  { name: "NYX", handle: "nyx" },
  { name: "L'Oréal", handle: "loreal" },
  { name: "Olaplex", handle: "olaplex" },
  { name: "HUDA BEAUTY", handle: "huda-beauty" },
  { name: "BYOMA", handle: "byoma" },
]

type Props = {
  headline: string
}

export function BrandWall({ headline }: Props) {
  const { ref, isInView, containerVariants, variants, transition } = useScrollReveal({ threshold: 0.1 })

  return (
    <section className="py-section bg-ink overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <p className="text-label text-cream/30 mb-10">{headline}</p>

        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {BRANDS.map((brand) => (
            <motion.div
              key={brand.handle}
              variants={variants}
              transition={transition}
              className="border-t border-cream/10 last:border-b"
            >
              <Link
                href={`/collections/${brand.handle}`}
                className="group flex items-center justify-between py-4 md:py-5"
                data-cursor="link"
              >
                <span
                  className="text-display-l font-display font-bold text-cream/20 group-hover:text-lime transition-colors duration-300 leading-none tracking-[-0.02em]"
                >
                  {brand.name}
                </span>
                <span className="text-label text-cream/20 group-hover:text-lime transition-colors duration-300 opacity-0 group-hover:opacity-100">
                  EXPLORE →
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
