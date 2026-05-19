import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils/cn"
import { formatPKR, calculateDiscountPercent } from "@/lib/utils/money"
import type { ShopifyProduct } from "@/lib/shopify/types"

type Props = {
  product: ShopifyProduct
  priority?: boolean
  className?: string
}

export function ProductCard({ product, priority = false, className }: Props) {
  const price = product.priceRange.minVariantPrice.amount
  const compareAt = product.compareAtPriceRange.minVariantPrice.amount
  const discount = calculateDiscountPercent(price, compareAt !== "0.0" ? compareAt : null)

  return (
    <article className={cn("group", className)}>
      <Link href={`/products/${product.handle}`} className="block" data-cursor="link">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[3/4] bg-ivory mb-3">
          {product.featuredImage && (
            <Image
              src={`${product.featuredImage.url}&width=800`}
              alt={product.featuredImage.altText ?? product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              priority={priority}
              style={{ viewTransitionName: `product-${product.handle}` }}
            />
          )}

          {/* Discount badge */}
          {discount && (
            <span className="absolute top-2 left-2 bg-lime text-ink text-label px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          )}

          {/* Out of stock overlay */}
          {!product.availableForSale && (
            <div className="absolute inset-0 bg-cream/60 flex items-end p-3">
              <span className="text-label text-ink/60">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-label text-ink/40 mb-0.5">{product.vendor}</p>
          <h3 className="text-sm font-display text-ink leading-tight mb-1 line-clamp-2">
            {product.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-ink">{formatPKR(price)}</span>
            {discount && compareAt !== "0.0" && (
              <span className="text-sm text-ink/40 line-through">{formatPKR(compareAt)}</span>
            )}
          </div>
        </div>
      </Link>
    </article>
  )
}
