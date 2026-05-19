export type ShopifyImage = {
  url: string
  altText: string | null
  width: number | null
  height: number | null
}

export type ShopifyMoney = {
  amount: string
  currencyCode: string
}

export type ShopifyProductVariant = {
  id: string
  title: string
  availableForSale: boolean
  price: ShopifyMoney
  compareAtPrice: ShopifyMoney | null
  selectedOptions: Array<{ name: string; value: string }>
  image: ShopifyImage | null
  quantityAvailable: number | null
}

export type ShopifyProduct = {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  vendor: string
  tags: string[]
  availableForSale: boolean
  featuredImage: ShopifyImage | null
  images: ShopifyImage[]
  priceRange: {
    minVariantPrice: ShopifyMoney
    maxVariantPrice: ShopifyMoney
  }
  compareAtPriceRange: {
    minVariantPrice: ShopifyMoney
    maxVariantPrice: ShopifyMoney
  }
  variants: ShopifyProductVariant[]
  options: Array<{ id: string; name: string; values: string[] }>
  seo: { title: string | null; description: string | null }
}

export type ShopifyCollection = {
  id: string
  handle: string
  title: string
  description: string
  image: ShopifyImage | null
  products: ShopifyProduct[]
}

export type ShopifyCartLine = {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    selectedOptions: Array<{ name: string; value: string }>
    product: {
      handle: string
      title: string
      featuredImage: ShopifyImage | null
    }
    price: ShopifyMoney
    compareAtPrice: ShopifyMoney | null
    image: ShopifyImage | null
  }
  cost: {
    totalAmount: ShopifyMoney
  }
}

export type ShopifyCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  lines: ShopifyCartLine[]
  cost: {
    subtotalAmount: ShopifyMoney
    totalAmount: ShopifyMoney
  }
}

export type ShopifyPolicy = {
  title: string
  body: string
  handle: string
  url: string
}

export type ShopifyFetchOptions = {
  query: string
  variables?: Record<string, unknown>
  cache?: RequestCache
  tags?: string[]
  revalidate?: number
}
