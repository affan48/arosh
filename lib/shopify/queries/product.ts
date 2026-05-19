import { shopifyFetch } from "../client"
import {
  PRODUCT_CARD_FRAGMENT,
  PRODUCT_DETAIL_FRAGMENT,
} from "../fragments"
import type { ShopifyProduct } from "../types"
import { SEED_PRODUCTS } from "@/lib/data/seed-products"

const GET_PRODUCT = `
  ${PRODUCT_DETAIL_FRAGMENT}
  query GetProduct($handle: String!) {
    product(handle: $handle) {
      ...ProductDetailFragment
    }
  }
`

const GET_PRODUCTS = `
  ${PRODUCT_CARD_FRAGMENT}
  query GetProducts($first: Int!, $query: String, $sortKey: ProductSortKeys, $reverse: Boolean, $after: String) {
    products(first: $first, query: $query, sortKey: $sortKey, reverse: $reverse, after: $after) {
      nodes { ...ProductCardFragment }
      pageInfo { hasNextPage endCursor }
    }
  }
`

const GET_PRODUCT_RECOMMENDATIONS = `
  ${PRODUCT_CARD_FRAGMENT}
  query GetProductRecommendations($productId: ID!) {
    productRecommendations(productId: $productId) {
      ...ProductCardFragment
    }
  }
`

type ProductsVars = {
  first?: number
  query?: string
  sortKey?: string
  reverse?: boolean
  after?: string
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  try {
    const { data } = await shopifyFetch<{ product?: ShopifyProduct | null }>({
      query: GET_PRODUCT,
      variables: { handle },
      tags: ["product", `product-${handle}`],
      revalidate: 300,
    })

    if (data.product) return data.product
  } catch {
    // Local seed products keep product pages available while Shopify is not configured.
  }

  return SEED_PRODUCTS.find((product) => product.handle === handle) ?? null
}

export async function getProducts(vars: ProductsVars = {}): Promise<{
  products: ShopifyProduct[]
  hasNextPage: boolean
  endCursor: string | null
}> {
  try {
    const { data } = await shopifyFetch<{
      products?: { nodes: ShopifyProduct[]; pageInfo: { hasNextPage: boolean; endCursor: string | null } }
    }>({
      query: GET_PRODUCTS,
      variables: { first: 24, ...vars },
      tags: ["products"],
      revalidate: 60,
    })

    return {
      products: data.products?.nodes ?? [],
      hasNextPage: data.products?.pageInfo.hasNextPage ?? false,
      endCursor: data.products?.pageInfo.endCursor ?? null,
    }
  } catch {
    return {
      products: [],
      hasNextPage: false,
      endCursor: null,
    }
  }
}

export async function getFeaturedProducts(count = 8): Promise<ShopifyProduct[]> {
  const { products } = await getProducts({ first: count })
  return products
}

export async function getProductRecommendations(
  productId: string
): Promise<ShopifyProduct[]> {
  const { data } = await shopifyFetch<{
    productRecommendations: ShopifyProduct[]
  }>({
    query: GET_PRODUCT_RECOMMENDATIONS,
    variables: { productId },
    tags: ["products"],
    revalidate: 300,
  })
  return data.productRecommendations
}
