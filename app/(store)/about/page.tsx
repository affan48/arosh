import { getAboutPage } from "@/lib/sanity/queries"
import { generateSEO } from "@/lib/utils/seo"

export const revalidate = 3600
export const metadata = generateSEO({
  title: "About",
  description: "The story behind Aroosh Cosmetics — Pakistan's destination for premium imported beauty.",
})

export default async function AboutPage() {
  const about = await getAboutPage().catch(() => null)

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-section">
      <div className="max-w-3xl">
        <p className="text-label text-ink/40 mb-4">OUR STORY</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-8">
          {about?.headline ?? "Premium Beauty,\nDelivered to Pakistan."}
        </h1>
        {about?.subheadline && (
          <p className="font-editorial text-xl italic text-ink/60 mb-10">
            {about.subheadline}
          </p>
        )}
        <div className="prose prose-ink max-w-none text-ink/70 leading-relaxed">
          {!about && (
            <>
              <p>
                Aroosh Cosmetics was founded with a single mission: to bring the
                world&apos;s best beauty brands to Pakistan at prices and with a
                shopping experience that respects our customers.
              </p>
              <p>
                We stock only authentic, imported products — Dior, Charlotte
                Tilbury, NARS, Rare Beauty, e.l.f., Maybelline, Sephora, NYX, and
                more. Every product is sourced directly from authorised distributors.
              </p>
              <p>
                Cash on Delivery is available across Pakistan because we believe
                premium beauty should be accessible to everyone.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
