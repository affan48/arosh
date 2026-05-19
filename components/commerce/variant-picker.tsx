"use client"

import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils/cn"
import { formatPKR, calculateDiscountPercent } from "@/lib/utils/money"
import { useCart } from "@/lib/shopify/cart-context"
import { CODCallout } from "./cod-callout"
import type { ShopifyProduct, ShopifyProductVariant } from "@/lib/shopify/types"

type Props = {
  product: ShopifyProduct
}

function getSelectedVariant(
  variants: ShopifyProductVariant[],
  selected: Record<string, string>
): ShopifyProductVariant | undefined {
  return variants.find((variant) =>
    variant.selectedOptions.every((option) => selected[option.name] === option.value)
  )
}

export function VariantPicker({ product }: Props) {
  const { addItem, isLoading } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [addedMessage, setAddedMessage] = useState(false)

  const initialSelected = product.options.reduce<Record<string, string>>(
    (acc, option) => {
      acc[option.name] = option.values[0]
      return acc
    },
    {}
  )
  const [selected, setSelected] = useState(initialSelected)

  const variant = getSelectedVariant(product.variants, selected)
  const price = variant?.price.amount ?? product.priceRange.minVariantPrice.amount
  const compareAt = variant?.compareAtPrice?.amount ?? null
  const discount = calculateDiscountPercent(price, compareAt)
  const available = variant?.availableForSale ?? product.availableForSale
  const isSeedProduct = product.id.startsWith("seed-")

  const handleAdd = async () => {
    if (!variant || !available) return
    await addItem(variant.id, quantity)
    setAddedMessage(true)
    setTimeout(() => setAddedMessage(false), 2000)
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span className="text-h2 font-display font-bold text-ink">
          {formatPKR(price)}
        </span>
        {discount && compareAt && (
          <>
            <span className="text-body text-ink/40 line-through">
              {formatPKR(compareAt)}
            </span>
            <span className="text-label bg-lime text-ink px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          </>
        )}
      </div>

      {product.options
        .filter((option) => option.values.length > 1 || option.name !== "Title")
        .map((option) => (
          <div key={option.id}>
            <p className="text-label text-ink/50 mb-2">
              {option.name.toUpperCase()} -{" "}
              <span className="text-ink">{selected[option.name]}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => {
                const optVariant = getSelectedVariant(product.variants, {
                  ...selected,
                  [option.name]: value,
                })
                const isSelected = selected[option.name] === value
                const isAvailable = optVariant?.availableForSale ?? true

                return (
                  <button
                    key={value}
                    onClick={() =>
                      setSelected((prev) => ({ ...prev, [option.name]: value }))
                    }
                    disabled={!isAvailable}
                    className={cn(
                      "px-3 py-1.5 text-sm border rounded transition-colors",
                      isSelected
                        ? "bg-ink text-cream border-ink"
                        : "bg-cream text-ink border-line hover:border-ink",
                      !isAvailable && "opacity-40 cursor-not-allowed line-through"
                    )}
                    aria-pressed={isSelected}
                    aria-label={`${option.name}: ${value}`}
                  >
                    {value}
                  </button>
                )
              })}
            </div>
          </div>
        ))}

      <div>
        <p className="text-label text-ink/50 mb-2">QUANTITY</p>
        <div className="flex items-center border border-line rounded w-fit">
          <button
            className="w-10 h-10 flex items-center justify-center text-ink/60 hover:text-ink transition-colors"
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="w-10 text-center text-sm font-medium">{quantity}</span>
          <button
            className="w-10 h-10 flex items-center justify-center text-ink/60 hover:text-ink transition-colors"
            onClick={() => setQuantity((current) => current + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {isSeedProduct ? (
        <Link
          href={`/contact?product=${encodeURIComponent(product.handle)}`}
          className="w-full py-4 text-label font-bold rounded bg-lime text-ink text-center transition-all hover:bg-lime/90 active:scale-[0.98]"
          data-cursor="link"
        >
          CONTACT TO ORDER
        </Link>
      ) : (
        <button
          onClick={handleAdd}
          disabled={!available || isLoading}
          className={cn(
            "w-full py-4 text-label font-bold rounded transition-all",
            available
              ? "bg-lime text-ink hover:bg-lime/90 active:scale-[0.98]"
              : "bg-ink/10 text-ink/40 cursor-not-allowed"
          )}
          data-cursor="link"
        >
          {addedMessage
            ? "ADDED"
            : isLoading
            ? "ADDING..."
            : available
            ? "ADD TO BAG"
            : "OUT OF STOCK"}
        </button>
      )}

      <CODCallout />
    </div>
  )
}
