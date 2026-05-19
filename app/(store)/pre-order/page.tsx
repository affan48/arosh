import Link from "next/link"
import { generateSEO } from "@/lib/utils/seo"

export const revalidate = 3600
export const metadata = generateSEO({
  title: "Pre-Order",
  description: "Reserve upcoming arrivals before they land in Pakistan. Pre-order exclusive beauty products from Aroosh Cosmetics.",
})

const PREORDER_ITEMS = [
  {
    brand: "Charlotte Tilbury",
    name: "Pillow Talk Dreams Come True Lip & Cheek Palette",
    eta: "Late June 2025",
    price: "Rs. 18,500",
  },
  {
    brand: "Rare Beauty",
    name: "Find Comfort Body Collection — Full Set",
    eta: "July 2025",
    price: "Rs. 12,000",
  },
  {
    brand: "NARS",
    name: "Light Reflecting Foundation — Expanded Range",
    eta: "July 2025",
    price: "Rs. 9,500",
  },
]

export default function PreOrderPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-section">
      {/* Header */}
      <div className="max-w-2xl mb-16">
        <p className="text-label text-ink/40 mb-4">COMING SOON</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-6">
          Pre-Order
        </h1>
        <p className="font-editorial text-xl italic text-ink/60">
          Reserve upcoming arrivals before they land in Pakistan. Pay on delivery — no charge until your order ships.
        </p>
      </div>

      {/* How it works */}
      <div className="grid md:grid-cols-3 gap-6 mb-20 p-8 bg-ivory border border-line">
        {[
          { step: "01", title: "Reserve", body: "Place a pre-order at today's price. No payment required upfront." },
          { step: "02", title: "We Import", body: "We source your item directly. You'll get shipping updates via WhatsApp." },
          { step: "03", title: "Pay on Delivery", body: "Cash on Delivery when your order arrives. Cancel anytime before shipping." },
        ].map((item) => (
          <div key={item.step}>
            <p className="text-label text-lime mb-3">{item.step}</p>
            <p className="font-display font-bold text-ink text-lg mb-2">{item.title}</p>
            <p className="text-sm text-ink/60 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>

      {/* Pre-order items */}
      <p className="text-label text-ink/40 mb-8">UPCOMING ARRIVALS</p>
      <div className="flex flex-col divide-y divide-line">
        {PREORDER_ITEMS.map((item) => (
          <div
            key={item.name}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6"
          >
            <div>
              <p className="text-label text-ink/40 mb-1">{item.brand}</p>
              <p className="font-display font-bold text-ink text-lg leading-snug">{item.name}</p>
              <p className="text-sm text-ink/50 mt-1">ETA: {item.eta}</p>
            </div>
            <div className="flex items-center gap-6 shrink-0">
              <p className="font-display font-bold text-ink">{item.price}</p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-10 px-6 bg-ink text-cream text-label hover:bg-moss transition-colors"
              >
                ENQUIRE
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 p-8 bg-lime">
        <p className="font-display font-bold text-ink text-xl mb-2">Don&apos;t see what you&apos;re looking for?</p>
        <p className="text-sm text-ink/70 mb-6">
          Send us a WhatsApp message or fill out the contact form and we&apos;ll source it for you.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center h-11 px-8 bg-ink text-cream text-label hover:bg-moss transition-colors"
        >
          MAKE A REQUEST
        </Link>
      </div>
    </div>
  )
}
