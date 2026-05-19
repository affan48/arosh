"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/lib/shopify/cart-context"

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections/sale", label: "Sale" },
  { href: "/collections/new-arrivals", label: "New Arrivals" },
  { href: "/pre-order", label: "Pre-Order" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const { cart, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const itemCount = cart?.totalQuantity ?? 0

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-sm border-b border-line">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 h-14 flex items-center justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="text-label font-display font-bold tracking-[0.1em] text-ink hover:text-moss transition-colors"
            data-cursor="link"
          >
            AROOSH COSMETICS
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-label text-ink/60 hover:text-ink transition-colors"
                data-cursor="link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Cart + hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={openCart}
              className="text-label relative text-ink/70 hover:text-ink transition-colors"
              aria-label={`Cart (${itemCount} items)`}
              data-cursor="link"
            >
              BAG
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-lime text-ink text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 w-5 h-5 justify-center items-center"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-ink origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px bg-ink"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-ink origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed inset-0 z-40 bg-cream flex flex-col pt-20 px-8 pb-10"
          >
            <nav className="flex flex-col gap-6 mt-8" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    className="text-display-l font-display font-bold tracking-tight text-ink hover:text-lime transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-line">
              <p className="text-label text-ink/40">arooshcosmetics.pk</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-14" />
    </>
  )
}
