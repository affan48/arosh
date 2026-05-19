"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import type { ShopifyCart } from "./types"
import {
  getCartAction,
  addToCartAction,
  updateCartLineAction,
  removeCartLineAction,
} from "./actions"

type CartContextType = {
  cart: ShopifyCart | null
  isLoading: boolean
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (variantId: string, quantity?: number) => Promise<void>
  updateItem: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    getCartAction().then(setCart).catch(() => {})
  }, [])

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)

  const addItem = async (variantId: string, quantity = 1) => {
    setIsLoading(true)
    try {
      const updated = await addToCartAction(variantId, quantity)
      setCart(updated)
      openCart()
    } finally {
      setIsLoading(false)
    }
  }

  const updateItem = async (lineId: string, quantity: number) => {
    setIsLoading(true)
    try {
      const updated = await updateCartLineAction(lineId, quantity)
      setCart(updated)
    } finally {
      setIsLoading(false)
    }
  }

  const removeItem = async (lineId: string) => {
    setIsLoading(true)
    try {
      const updated = await removeCartLineAction(lineId)
      setCart(updated)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <CartContext.Provider
      value={{ cart, isLoading, isOpen, openCart, closeCart, addItem, updateItem, removeItem }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
