"use server"

import { cookies } from "next/headers"
import {
  createCart,
  addToCart,
  updateCartLine,
  removeCartLine,
  getCart,
} from "./queries/cart"
import type { ShopifyCart } from "./types"

const CART_COOKIE = "aroosh_cart_id"

async function getOrCreateCart(): Promise<{ cartId: string; cart: ShopifyCart }> {
  const cookieStore = await cookies()
  const existingId = cookieStore.get(CART_COOKIE)?.value

  if (existingId) {
    const cart = await getCart(existingId)
    if (cart) return { cartId: existingId, cart }
  }

  const cart = await createCart()
  const cookieStore2 = await cookies()
  cookieStore2.set(CART_COOKIE, cart.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: "/",
  })
  return { cartId: cart.id, cart }
}

export async function addToCartAction(
  variantId: string,
  quantity = 1
): Promise<ShopifyCart> {
  const { cartId } = await getOrCreateCart()
  return addToCart(cartId, variantId, quantity)
}

export async function updateCartLineAction(
  lineId: string,
  quantity: number
): Promise<ShopifyCart> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) throw new Error("No cart found")
  return updateCartLine(cartId, lineId, quantity)
}

export async function removeCartLineAction(lineId: string): Promise<ShopifyCart> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) throw new Error("No cart found")
  return removeCartLine(cartId, lineId)
}

export async function getCartAction(): Promise<ShopifyCart | null> {
  const cookieStore = await cookies()
  const cartId = cookieStore.get(CART_COOKIE)?.value
  if (!cartId) return null
  return getCart(cartId)
}
