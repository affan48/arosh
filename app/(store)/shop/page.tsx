import { getProducts } from "@/lib/shopify/queries/product"
import { ProductCard } from "@/components/commerce/product-card"
import { generateSEO } from "@/lib/utils/seo"
import { SEED_PRODUCTS } from "@/lib/data/seed-products"

export const revalidate = 60

export const metadata = generateSEO({
  title: "Shop All",
  description: "Browse our full collection of premium imported beauty products.",
})

export default async function ShopPage() {
  const { products: shopifyProducts } = await getProducts({ first: 48 })
  const products = shopifyProducts.length ? shopifyProducts : SEED_PRODUCTS

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-12">
      <div className="mb-10">
        <p className="text-label text-ink/40 mb-2">AROOSH COSMETICS</p>
        <h1 className="text-display-l font-display font-bold text-ink tracking-[-0.02em] leading-tight">
          Shop All
        </h1>
        <p className="text-sm text-ink/50 mt-2">{products.length} products</p>
      </div>

      {products.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-ink/40">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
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
