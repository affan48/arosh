"use client"

import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/lib/shopify/cart-context"
import { formatPKR } from "@/lib/utils/money"
import { CODCallout } from "@/components/commerce/cod-callout"

export default function CartPage() {
  const { cart, isLoading, updateItem, removeItem } = useCart()

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
      <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] mb-10">
        Your Bag
      </h1>

      {!cart || cart.lines.length === 0 ? (
        <div className="py-24 text-center flex flex-col items-center gap-4">
          <p className="text-ink/50">Your bag is empty.</p>
          <Link href="/shop" className="text-label bg-lime text-ink px-6 py-3 rounded hover:opacity-90 transition-opacity">
            START SHOPPING →
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-[1fr_360px] gap-10 md:gap-16">
          {/* Line items */}
          <ul className="flex flex-col divide-y divide-line" aria-label="Cart items">
            {cart.lines.map((line) => (
              <li key={line.id} className="flex gap-5 py-6">
                <div className="relative w-24 h-32 bg-ivory flex-shrink-0 overflow-hidden rounded">
                  {line.merchandise.image && (
                    <Image
                      src={`${line.merchandise.image.url}&width=200`}
                      alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-display font-medium text-ink mb-1">
                      {line.merchandise.product.title}
                    </p>
                    {line.merchandise.selectedOptions
                      .filter((o) => o.name !== "Title")
                      .map((o) => (
                        <p key={o.name} className="text-label text-ink/40">
                          {o.name}: {o.value}
                        </p>
                      ))}
                    <p className="text-sm font-medium text-ink mt-2">
                      {formatPKR(line.merchandise.price.amount)}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-line rounded">
                      <button
                        className="w-8 h-8 flex items-center justify-center text-ink/60 hover:text-ink transition-colors"
                        onClick={() =>
                          line.quantity > 1
                            ? updateItem(line.id, line.quantity - 1)
                            : removeItem(line.id)
                        }
                        disabled={isLoading}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">{line.quantity}</span>
                      <button
                        className="w-8 h-8 flex items-center justify-center text-ink/60 hover:text-ink transition-colors"
                        onClick={() => updateItem(line.id, line.quantity + 1)}
                        disabled={isLoading}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="text-label text-ink/40 hover:text-ink transition-colors"
                      onClick={() => removeItem(line.id)}
                      disabled={isLoading}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="font-medium text-ink">
                  {formatPKR(line.cost.totalAmount.amount)}
                </p>
              </li>
            ))}
          </ul>

          {/* Order summary */}
          <div className="md:sticky md:top-24 md:self-start flex flex-col gap-5">
            <h2 className="text-label text-ink font-bold">ORDER SUMMARY</h2>
            <div className="flex items-center justify-between text-sm text-ink/60">
              <span>Subtotal</span>
              <span>{formatPKR(cart.cost.subtotalAmount.amount)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-ink/60">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="flex items-center justify-between font-bold text-ink border-t border-line pt-4">
              <span>Total</span>
              <span>{formatPKR(cart.cost.totalAmount.amount)}</span>
            </div>

            <CODCallout />

            <a
              href={cart.checkoutUrl}
              className="block w-full bg-lime text-ink text-label font-bold text-center py-4 rounded hover:opacity-90 active:scale-[0.98] transition-all"
            >
              PROCEED TO CHECKOUT →
            </a>
            <Link
              href="/shop"
              className="block w-full text-center text-label text-ink/50 hover:text-ink transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
