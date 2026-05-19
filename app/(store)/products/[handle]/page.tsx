import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { getProduct } from "@/lib/shopify/queries/product"
import { ProductGallery } from "@/components/commerce/product-gallery"
import { VariantPicker } from "@/components/commerce/variant-picker"
import { SEED_PRODUCTS } from "@/lib/data/seed-products"

export const revalidate = 300

export function generateStaticParams() {
  return SEED_PRODUCTS.map((product) => ({
    handle: product.handle,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle)
  if (!product) return {}

  const price = product.priceRange.minVariantPrice.amount
  const image = product.featuredImage?.url

  return {
    title: product.seo.title ?? product.title,
    description: product.seo.description ?? product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: image ? [{ url: image }] : undefined,
      type: "website",
    },
    other: {
      "product:price:amount": price,
      "product:price:currency": "PKR",
    },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProduct(handle)

  if (!product) notFound()

  /* JSON-LD Product schema */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((img) => img.url),
    brand: { "@type": "Brand", name: product.vendor },
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      price: product.priceRange.minVariantPrice.amount,
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: { "@type": "Organization", name: "Aroosh Cosmetics" },
    },
  }

  const images = product.images.length
    ? product.images
    : product.featuredImage
    ? [product.featuredImage]
    : []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex gap-2 items-center text-label text-ink/40 mb-8">
          <Link href="/" className="hover:text-ink transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ink transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-ink">{product.title}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-24">
          {/* Gallery */}
          <ProductGallery
            images={images}
            productTitle={product.title}
            handle={product.handle}
          />

          {/* Product info */}
          <div className="md:sticky md:top-24 md:self-start">
            <p className="text-label text-ink/40 mb-2">{product.vendor}</p>
            <h1 className="text-h2 font-display font-bold text-ink tracking-[-0.01em] leading-tight mb-6">
              {product.title}
            </h1>

            <VariantPicker product={product} />

            {/* Description */}
            {product.descriptionHtml && (
              <div className="mt-8 pt-8 border-t border-line">
                <h2 className="text-label text-ink/40 mb-4">PRODUCT DETAILS</h2>
                <div
                  className="text-sm text-ink/70 leading-relaxed prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
