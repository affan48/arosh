"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useCart } from "@/lib/shopify/cart-context"
import { formatPKR } from "@/lib/utils/money"
import { CODCallout } from "./cod-callout"

export function CartDrawer() {
  const { cart, isOpen, isLoading, closeCart, updateItem, removeItem } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-[61] w-full max-w-md bg-cream flex flex-col shadow-2xl"
            aria-label="Shopping cart"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <h2 className="text-label text-ink font-bold">
                YOUR BAG {cart?.totalQuantity ? `(${cart.totalQuantity})` : ""}
              </h2>
              <button
                onClick={closeCart}
                className="text-ink/50 hover:text-ink transition-colors text-sm"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {/* Lines */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!cart || cart.lines.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <p className="text-ink/50">Your bag is empty.</p>
                  <button
                    onClick={closeCart}
                    className="text-label underline underline-offset-4 text-ink hover:text-lime transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <ul className="flex flex-col gap-5" aria-label="Cart items">
                  {cart.lines.map((line) => (
                    <motion.li
                      key={line.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex gap-4"
                    >
                      {/* Image */}
                      <div className="relative w-20 h-24 bg-ivory flex-shrink-0 rounded overflow-hidden">
                        {line.merchandise.image && (
                          <Image
                            src={`${line.merchandise.image.url}&width=200`}
                            alt={line.merchandise.image.altText ?? line.merchandise.product.title}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-display font-medium text-ink leading-tight mb-0.5 truncate">
                          {line.merchandise.product.title}
                        </p>
                        {line.merchandise.selectedOptions.length > 0 && (
                          <p className="text-label text-ink/40 mb-2">
                            {line.merchandise.selectedOptions
                              .filter((o) => o.name !== "Title")
                              .map((o) => o.value)
                              .join(" / ")}
                          </p>
                        )}
                        <p className="text-sm font-medium text-ink">
                          {formatPKR(line.merchandise.price.amount)}
                        </p>

                        {/* Qty + remove */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-line rounded">
                            <button
                              className="w-7 h-7 flex items-center justify-center text-ink/60 hover:text-ink transition-colors"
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
                            <span className="w-6 text-center text-sm">{line.quantity}</span>
                            <button
                              className="w-7 h-7 flex items-center justify-center text-ink/60 hover:text-ink transition-colors"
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
                            aria-label="Remove item"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart && cart.lines.length > 0 && (
              <div className="px-6 py-5 border-t border-line flex flex-col gap-4">
                <CODCallout />
                <div className="flex items-center justify-between">
                  <span className="text-label text-ink/60">SUBTOTAL</span>
                  <span className="text-base font-bold text-ink">
                    {formatPKR(cart.cost.subtotalAmount.amount)}
                  </span>
                </div>
                <a
                  href={cart.checkoutUrl}
                  className="block w-full bg-lime text-ink text-label font-bold text-center py-4 rounded transition-opacity hover:opacity-90 active:opacity-80"
                  data-cursor="link"
                >
                  PROCEED TO CHECKOUT
                </a>
                <p className="text-center text-label text-ink/30">
                  Taxes and shipping calculated at checkout
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
