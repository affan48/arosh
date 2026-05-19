export const IMAGE_FRAGMENT = `
  fragment ImageFragment on Image {
    url
    altText
    width
    height
  }
`

export const MONEY_FRAGMENT = `
  fragment MoneyFragment on MoneyV2 {
    amount
    currencyCode
  }
`

export const PRODUCT_CARD_FRAGMENT = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  fragment ProductCardFragment on Product {
    id
    handle
    title
    vendor
    tags
    availableForSale
    featuredImage {
      ...ImageFragment
    }
    priceRange {
      minVariantPrice { ...MoneyFragment }
      maxVariantPrice { ...MoneyFragment }
    }
    compareAtPriceRange {
      minVariantPrice { ...MoneyFragment }
      maxVariantPrice { ...MoneyFragment }
    }
  }
`

export const PRODUCT_VARIANT_FRAGMENT = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  fragment ProductVariantFragment on ProductVariant {
    id
    title
    availableForSale
    quantityAvailable
    price { ...MoneyFragment }
    compareAtPrice { ...MoneyFragment }
    selectedOptions { name value }
    image { ...ImageFragment }
  }
`

export const PRODUCT_DETAIL_FRAGMENT = `
  ${PRODUCT_CARD_FRAGMENT}
  ${PRODUCT_VARIANT_FRAGMENT}
  fragment ProductDetailFragment on Product {
    ...ProductCardFragment
    description
    descriptionHtml
    images(first: 20) {
      nodes { ...ImageFragment }
    }
    options { id name values }
    variants(first: 100) {
      nodes { ...ProductVariantFragment }
    }
    seo { title description }
  }
`

export const CART_LINE_FRAGMENT = `
  ${IMAGE_FRAGMENT}
  ${MONEY_FRAGMENT}
  fragment CartLineFragment on CartLine {
    id
    quantity
    cost {
      totalAmount { ...MoneyFragment }
    }
    merchandise {
      ... on ProductVariant {
        id
        title
        selectedOptions { name value }
        price { ...MoneyFragment }
        compareAtPrice { ...MoneyFragment }
        image { ...ImageFragment }
        product {
          handle
          title
          featuredImage { ...ImageFragment }
        }
      }
    }
  }
`

export const CART_FRAGMENT = `
  ${CART_LINE_FRAGMENT}
  ${MONEY_FRAGMENT}
  fragment CartFragment on Cart {
    id
    checkoutUrl
    totalQuantity
    lines(first: 100) {
      nodes { ...CartLineFragment }
    }
    cost {
      subtotalAmount { ...MoneyFragment }
      totalAmount { ...MoneyFragment }
    }
  }
`
