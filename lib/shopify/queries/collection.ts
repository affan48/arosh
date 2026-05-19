import { shopifyFetch } from "../client"
import { PRODUCT_CARD_FRAGMENT } from "../fragments"
import type { ShopifyCollection } from "../types"

const GET_COLLECTION = `
  ${PRODUCT_CARD_FRAGMENT}
  query GetCollection($handle: String!, $first: Int!, $sortKey: ProductCollectionSortKeys, $reverse: Boolean, $after: String) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image {
        url
        altText
        width
        height
      }
      products(first: $first, sortKey: $sortKey, reverse: $reverse, after: $after) {
        nodes { ...ProductCardFragment }
        pageInfo { hasNextPage endCursor }
      }
    }
  }
`

const GET_COLLECTIONS = `
  query GetCollections($first: Int!) {
    collections(first: $first) {
      nodes {
        id
        handle
        title
        image {
          url
          altText
          width
          height
        }
      }
    }
  }
`

type CollectionVars = {
  handle: string
  first?: number
  sortKey?: string
  reverse?: boolean
  after?: string
}

export async function getCollection(
  vars: CollectionVars
): Promise<ShopifyCollection | null> {
  const { data } = await shopifyFetch<{
    collection?: (Omit<ShopifyCollection, "products"> & {
      products: { nodes: ShopifyCollection["products"]; pageInfo: { hasNextPage: boolean; endCursor: string | null } }
    }) | null
  }>({
    query: GET_COLLECTION,
    variables: { first: 24, ...vars },
    tags: ["collection", `collection-${vars.handle}`],
    revalidate: 60,
  })

  if (!data.collection) return null

  return {
    ...data.collection,
    products: data.collection.products.nodes,
  }
}

export async function getCollections(): Promise<
  Pick<ShopifyCollection, "id" | "handle" | "title" | "image">[]
> {
  const { data } = await shopifyFetch<{
    collections?: { nodes: Pick<ShopifyCollection, "id" | "handle" | "title" | "image">[] }
  }>({
    query: GET_COLLECTIONS,
    variables: { first: 50 },
    tags: ["collections"],
    revalidate: 3600,
  })
  return data.collections?.nodes ?? []
}
