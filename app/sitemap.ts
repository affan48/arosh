import type { MetadataRoute } from "next"
import { getProducts } from "@/lib/shopify/queries/product"
import { getCollections } from "@/lib/shopify/queries/collection"
import { getJournalPosts } from "@/lib/sanity/queries"

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arooshcosmetics.pk"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ products }, collections, posts] = await Promise.all([
    getProducts({ first: 250 }).catch(() => ({ products: [], hasNextPage: false, endCursor: null })),
    getCollections().catch(() => []),
    getJournalPosts().catch(() => []),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE}/shop`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/journal`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ]

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE}/products/${p.handle}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  const collectionRoutes: MetadataRoute.Sitemap = collections.map((c) => ({
    url: `${BASE}/collections/${c.handle}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  const journalRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE}/journal/${p.slug.current}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  return [...staticRoutes, ...productRoutes, ...collectionRoutes, ...journalRoutes]
}
