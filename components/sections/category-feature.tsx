"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useClipReveal } from "@/hooks/use-clip-reveal"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { sanityImageUrl } from "@/lib/sanity/image"
import { cn } from "@/lib/utils/cn"
import type { CategoryFeature as CategoryFeatureType } from "@/lib/sanity/types"

type Props = {
  data: CategoryFeatureType
  reverse?: boolean
}

export function CategoryFeature({ data, reverse = false }: Props) {
  const clipRef = useClipReveal("left")
  const { ref, isInView, variants, transition } = useScrollReveal()
  const imgUrl = sanityImageUrl(data.image, { width: 900 })
  const bg = data.backgroundColor === "ivory" ? "bg-ivory" : "bg-sage"

  return (
    <section className={cn("overflow-hidden", bg)}>
      <div
        className={cn(
          "max-w-[1440px] mx-auto grid md:grid-cols-2 min-h-[60vh]",
          reverse && "md:[direction:rtl]"
        )}
      >
        {/* Image */}
        <div
          ref={clipRef as unknown as React.RefObject<HTMLDivElement>}
          className="relative overflow-hidden min-h-[350px] md:min-h-[500px]"
        >
          <Image
            src={imgUrl}
            alt={data.headline}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Text */}
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={transition}
          className={cn(
            "flex flex-col justify-center px-8 md:px-16 py-12 md:py-20",
            reverse && "[direction:ltr]"
          )}
        >
          <p className="text-label text-ink/40 mb-4">{data.label}</p>
          <h2 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-8">
            {data.headline}
          </h2>
          <Link
            href={`/collections/${data.collectionHandle}`}
            className="inline-flex items-center gap-2 text-label text-ink group"
            data-cursor="link"
          >
            <span className="underline underline-offset-4">{data.ctaText}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
