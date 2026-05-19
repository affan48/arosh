import type { Metadata } from "next"
import { Bricolage_Grotesque, Newsreader } from "next/font/google"
import { AnimationShell } from "@/components/ui/animation-shell"
import "./globals.css"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz", "wdth"],
})

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["italic"],
  weight: ["400", "500"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Aroosh Cosmetics — Premium Beauty in Pakistan",
    template: "%s | Aroosh Cosmetics",
  },
  description:
    "Shop imported premium makeup, skincare and haircare in Pakistan. Dior, Charlotte Tilbury, NARS, Rare Beauty, e.l.f. and more. Cash on Delivery available.",
  keywords: [
    "premium cosmetics Pakistan",
    "imported makeup Pakistan",
    "Charlotte Tilbury Pakistan",
    "Rare Beauty Pakistan",
    "NARS Pakistan",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://arooshcosmetics.pk"
  ),
  openGraph: {
    siteName: "Aroosh Cosmetics",
    locale: "en_PK",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${newsreader.variable}`}
    >
      <body className="bg-cream text-ink antialiased overflow-x-hidden">
        <AnimationShell>
          {/* Grain texture — static SVG, zero JS */}
          <div className="grain-overlay" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              <filter id="grain-noise">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.65"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#grain-noise)" />
            </svg>
          </div>
          {children}
        </AnimationShell>
      </body>
    </html>
  )
}
