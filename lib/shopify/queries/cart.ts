import { shopifyFetch } from "../client"
import { CART_FRAGMENT } from "../fragments"
import type { ShopifyCart } from "../types"

const CREATE_CART = `
  ${CART_FRAGMENT}
  mutation CartCreate($input: CartInput) {
    cartCreate(input: $input) {
      cart { ...CartFragment }
    }
  }
`

const GET_CART = `
  ${CART_FRAGMENT}
  query GetCart($cartId: ID!) {
    cart(id: $cartId) { ...CartFragment }
  }
`

const ADD_TO_CART = `
  ${CART_FRAGMENT}
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ...CartFragment }
    }
  }
`

const UPDATE_CART = `
  ${CART_FRAGMENT}
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ...CartFragment }
    }
  }
`

const REMOVE_FROM_CART = `
  ${CART_FRAGMENT}
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ...CartFragment }
    }
  }
`

function normalizeCart(cart: {
  id: string
  checkoutUrl: string
  totalQuantity: number
  lines: { nodes: ShopifyCart["lines"] }
  cost: ShopifyCart["cost"]
}): ShopifyCart {
  return {
    ...cart,
    lines: cart.lines.nodes,
  }
}

export async function createCart(): Promise<ShopifyCart> {
  const { data } = await shopifyFetch<{
    cartCreate: {
      cart: {
        id: string
        checkoutUrl: string
        totalQuantity: number
        lines: { nodes: ShopifyCart["lines"] }
        cost: ShopifyCart["cost"]
      }
    }
  }>({
    query: CREATE_CART,
    variables: { input: {} },
    cache: "no-store",
  })
  return normalizeCart(data.cartCreate.cart)
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const { data } = await shopifyFetch<{
    cart: {
      id: string
      checkoutUrl: string
      totalQuantity: number
      lines: { nodes: ShopifyCart["lines"] }
      cost: ShopifyCart["cost"]
    } | null
  }>({
    query: GET_CART,
    variables: { cartId },
    cache: "no-store",
  })
  return data.cart ? normalizeCart(data.cart) : null
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity = 1
): Promise<ShopifyCart> {
  const { data } = await shopifyFetch<{
    cartLinesAdd: {
      cart: {
        id: string
        checkoutUrl: string
        totalQuantity: number
        lines: { nodes: ShopifyCart["lines"] }
        cost: ShopifyCart["cost"]
      }
    }
  }>({
    query: ADD_TO_CART,
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity }] },
    cache: "no-store",
  })
  return normalizeCart(data.cartLinesAdd.cart)
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<ShopifyCart> {
  const { data } = await shopifyFetch<{
    cartLinesUpdate: {
      cart: {
        id: string
        checkoutUrl: string
        totalQuantity: number
        lines: { nodes: ShopifyCart["lines"] }
        cost: ShopifyCart["cost"]
      }
    }
  }>({
    query: UPDATE_CART,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
    cache: "no-store",
  })
  return normalizeCart(data.cartLinesUpdate.cart)
}

export async function removeCartLine(
  cartId: string,
  lineId: string
): Promise<ShopifyCart> {
  const { data } = await shopifyFetch<{
    cartLinesRemove: {
      cart: {
        id: string
        checkoutUrl: string
        totalQuantity: number
        lines: { nodes: ShopifyCart["lines"] }
        cost: ShopifyCart["cost"]
      }
    }
  }>({
    query: REMOVE_FROM_CART,
    variables: { cartId, lineIds: [lineId] },
    cache: "no-store",
  })
  return normalizeCart(data.cartLinesRemove.cart)
}
