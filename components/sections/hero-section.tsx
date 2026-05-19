"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { SplitText } from "@/components/ui/split-text"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { sanityImageUrl } from "@/lib/sanity/image"
import type { HeroSection as HeroSectionType } from "@/lib/sanity/types"

type Props = {
  data: HeroSectionType
}

export function HeroSection({ data }: Props) {
  const shouldReduce = useReducedMotion()
  const imgUrl = sanityImageUrl(data.image, { width: 1920 })

  return (
    <section className="relative h-[100dvh] min-h-[600px] flex flex-col overflow-hidden">
      {/* Background image */}
      <Image
        src={imgUrl}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-ink/30" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-[1440px] mx-auto w-full px-6 md:px-10">
        {/* Eyebrow */}
        {data.eyebrowText && (
          <motion.p
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.6 }}
            className="text-label text-cream/60 mt-8"
          >
            {data.eyebrowText}
          </motion.p>
        )}

        {/* Headline — pinned to bottom */}
        <div className="mt-auto pb-10 md:pb-16">
          <h1 className="text-display-xl font-display font-bold text-cream tracking-[-0.03em] leading-[0.95] mb-4">
            <SplitText
              text={data.headline}
              splitBy="words"
              className="inline-block mr-[0.25em]"
              enterDelay={2.0}
            />
          </h1>

          {data.subheadline && (
            <motion.p
              initial={shouldReduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.8, duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className="font-editorial text-xl text-cream/80 italic mb-8 max-w-md"
            >
              {data.subheadline}
            </motion.p>
          )}

          {data.ctaText && data.ctaUrl && (
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.0, duration: 0.5 }}
            >
              <MagneticButton>
                <Link
                  href={data.ctaUrl}
                  className="inline-flex items-center gap-2 bg-lime text-ink text-label font-bold px-8 py-4 rounded-sm hover:bg-lime/90 transition-colors"
                  data-cursor="link"
                >
                  {data.ctaText}
                  <span aria-hidden="true">→</span>
                </Link>
              </MagneticButton>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
