import { notFound } from "next/navigation"
import { getCollection } from "@/lib/shopify/queries/collection"
import { ProductCard } from "@/components/commerce/product-card"
import { generateSEO } from "@/lib/utils/seo"

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const collection = await getCollection({ handle })
  if (!collection) return {}
  return generateSEO({
    title: collection.title,
    description: collection.description,
    image: collection.image?.url,
  })
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const collection = await getCollection({ handle })

  if (!collection) notFound()

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
      <div className="mb-10">
        <p className="text-label text-ink/40 mb-2">COLLECTION</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="text-body text-ink/60 mt-3 max-w-xl">{collection.description}</p>
        )}
        <p className="text-sm text-ink/40 mt-2">{collection.products.length} products</p>
      </div>

      {collection.products.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-ink/40">No products in this collection yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {collection.products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={i < 4}
            />
          ))}
        </div>
      )}
    </div>
  )
}
