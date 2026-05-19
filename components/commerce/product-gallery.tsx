"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import type { ShopifyImage } from "@/lib/shopify/types"
import { cn } from "@/lib/utils/cn"

type Props = {
  images: ShopifyImage[]
  productTitle: string
  handle: string
}

export function ProductGallery({ images, productTitle, handle }: Props) {
  const [active, setActive] = useState(0)

  if (images.length === 0) return null

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={`${images[active].url}&width=1200`}
              alt={images[active].altText ?? productTitle}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
              style={{ viewTransitionName: `product-${handle}` }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "relative flex-shrink-0 w-16 h-20 overflow-hidden rounded transition-opacity",
                i === active ? "opacity-100 ring-1 ring-ink" : "opacity-50 hover:opacity-80"
              )}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
            >
              <Image
                src={`${img.url}&width=200`}
                alt={img.altText ?? `${productTitle} image ${i + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
