import type { ShopifyFetchOptions } from "./types"

const domain = process.env.SHOPIFY_STORE_DOMAIN ?? ""
const token = process.env.SHOPIFY_STOREFRONT_API_TOKEN ?? ""

export const isShopifyConfigured = Boolean(domain && token)

const endpoint = `https://${domain}/api/2024-04/graphql.json`

export async function shopifyFetch<T>({
  query,
  variables,
  cache = "force-cache",
  tags,
  revalidate,
}: ShopifyFetchOptions): Promise<{ data: T; errors?: unknown }> {
  if (!isShopifyConfigured) {
    /* Return typed empty shell when not configured */
    return { data: {} as T }
  }

  const nextConfig: { tags?: string[]; revalidate?: number } = {}
  if (tags) nextConfig.tags = tags
  if (revalidate !== undefined) nextConfig.revalidate = revalidate

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    cache,
    next: nextConfig,
  })

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`)
  }

  const json = await res.json()

  if (json.errors?.length) {
    console.error("Shopify GraphQL errors:", json.errors)
    throw new Error("Shopify GraphQL error")
  }

  return json
}
