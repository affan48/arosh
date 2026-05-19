import { shopifyFetch } from "../client"
import type { ShopifyPolicy } from "../types"

const GET_POLICIES = `
  query GetPolicies {
    shop {
      privacyPolicy { title body handle url }
      refundPolicy { title body handle url }
      termsOfService { title body handle url }
      shippingPolicy { title body handle url }
    }
  }
`

export async function getPolicies(): Promise<{
  privacyPolicy: ShopifyPolicy | null
  refundPolicy: ShopifyPolicy | null
  termsOfService: ShopifyPolicy | null
  shippingPolicy: ShopifyPolicy | null
}> {
  const { data } = await shopifyFetch<{
    shop: {
      privacyPolicy: ShopifyPolicy | null
      refundPolicy: ShopifyPolicy | null
      termsOfService: ShopifyPolicy | null
      shippingPolicy: ShopifyPolicy | null
    }
  }>({
    query: GET_POLICIES,
    tags: ["policies"],
    revalidate: 86400,
  })
  return data.shop
}
