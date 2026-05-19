"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { sanityImageUrl } from "@/lib/sanity/image"
import type { AtelierIntro as AtelierIntroType } from "@/lib/sanity/types"

type Props = { data: AtelierIntroType }

export function AtelierIntro({ data }: Props) {
  const { ref, isInView, variants, transition } = useScrollReveal()
  const imgUrl = sanityImageUrl(data.image, { width: 900 })

  return (
    <section className="py-section bg-cream">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Text */}
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={transition}
        >
          <p className="text-label text-ink/40 mb-6">THE ATELIER</p>
          <h2 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-6">
            {data.headline}
          </h2>
          <p className="text-body text-ink/60 leading-relaxed max-w-md">{data.body}</p>
        </motion.div>

        {/* Image */}
        <motion.div
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ ...transition, delay: 0.15 }}
          className="relative aspect-[4/5] overflow-hidden"
        >
          <Image
            src={imgUrl}
            alt={data.headline}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}
