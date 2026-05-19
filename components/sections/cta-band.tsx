"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { cn } from "@/lib/utils/cn"
import type { CtaBand as CtaBandType } from "@/lib/sanity/types"

type Props = { data: CtaBandType }

const BG_MAP = {
  ink: "bg-ink text-cream",
  moss: "bg-moss text-cream",
  sage: "bg-sage text-ink",
}

export function CtaBand({ data }: Props) {
  const { ref, isInView, variants, transition } = useScrollReveal()
  const bgClass = BG_MAP[data.backgroundColor ?? "ink"]

  return (
    <section className={cn("py-section", bgClass)}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 text-center">
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={transition}
          className="flex flex-col items-center gap-6"
        >
          <h2 className="text-display-l font-display font-bold tracking-[-0.02em] leading-tight max-w-2xl">
            {data.headline}
          </h2>
          {data.subheadline && (
            <p className="font-editorial text-xl italic opacity-70 max-w-md">
              {data.subheadline}
            </p>
          )}
          <MagneticButton>
            <Link
              href={data.ctaUrl}
              className={cn(
                "inline-flex items-center gap-2 text-label font-bold px-8 py-4 rounded-sm transition-opacity hover:opacity-90",
                data.backgroundColor === "sage"
                  ? "bg-ink text-cream"
                  : "bg-lime text-ink"
              )}
              data-cursor="link"
            >
              {data.ctaText}
              <span aria-hidden="true">→</span>
            </Link>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
