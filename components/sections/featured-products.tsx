"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"
import { ProductCard } from "@/components/commerce/product-card"
import type { ShopifyProduct } from "@/lib/shopify/types"

type Props = {
  headline: string
  products: ShopifyProduct[]
}

export function FeaturedProducts({ headline, products }: Props) {
  const { ref, isInView, containerVariants, variants, transition } = useScrollReveal()

  return (
    <section className="py-section bg-cream">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <h2 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight">
            {headline}
          </h2>
          <Link
            href="/shop"
            className="text-label text-ink/50 hover:text-ink transition-colors underline underline-offset-4 hidden md:block"
            data-cursor="link"
          >
            View All →
          </Link>
        </div>

        {/* Product grid */}
        <motion.div
          ref={ref as React.RefObject<HTMLDivElement>}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {products.slice(0, 8).map((product) => (
            <motion.div key={product.id} variants={variants} transition={transition}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/shop"
            className="text-label underline underline-offset-4 text-ink/60 hover:text-ink transition-colors"
            data-cursor="link"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  )
}
