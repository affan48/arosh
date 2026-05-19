import { notFound } from "next/navigation"
import { getPolicies } from "@/lib/shopify/queries/shop"
import { generateSEO } from "@/lib/utils/seo"
import type { ShopifyPolicy } from "@/lib/shopify/types"

export const revalidate = 86400

type Props = { params: Promise<{ handle: string }> }

const HANDLE_MAP: Record<string, keyof Awaited<ReturnType<typeof getPolicies>>> = {
  "privacy-policy": "privacyPolicy",
  "refund-policy": "refundPolicy",
  "terms-of-service": "termsOfService",
  "shipping-policy": "shippingPolicy",
}

export async function generateMetadata({ params }: Props) {
  const { handle } = await params
  const key = HANDLE_MAP[handle]
  if (!key) return {}
  const policies = await getPolicies().catch(() => null)
  const policy = policies?.[key] as ShopifyPolicy | null
  if (!policy) return {}
  return generateSEO({ title: policy.title })
}

export default async function PolicyPage({ params }: Props) {
  const { handle } = await params
  const key = HANDLE_MAP[handle]
  if (!key) notFound()

  const policies = await getPolicies().catch(() => null)
  const policy = policies?.[key] as ShopifyPolicy | null

  if (!policy) {
    return (
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-section">
        <p className="text-label text-ink/40 mb-4">POLICY</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-6 capitalize">
          {handle.replace(/-/g, " ")}
        </h1>
        <p className="text-ink/50 font-editorial italic">
          Policy information will appear here once your Shopify store is connected.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-section">
      <p className="text-label text-ink/40 mb-4">POLICY</p>
      <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight mb-10">
        {policy.title}
      </h1>
      <div
        className="prose prose-lg prose-ink text-ink/80 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: policy.body }}
      />
    </div>
  )
}
