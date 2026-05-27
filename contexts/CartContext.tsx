"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./AuthContext"

export interface CartItem {
  id: string
  productId: number
  name: string
  price: number
  originalPrice?: number
  image: string
  artisan: string
  quantity: number
  customization: {
    color?: string
    size?: string
    pattern?: string
    specialRequests?: string
  }
  deliveryTime: string
  inStock: boolean
  maxQuantity: number
}

interface CartContextType {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  subtotal: number
  tax: number
  shipping: number
  addToCart: (item: Omit<CartItem, "id">) => Promise<{ success: boolean; message: string }>
  removeFromCart: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  isInCart: (productId: number, customization?: CartItem["customization"]) => boolean
  getCartItem: (productId: number, customization?: CartItem["customization"]) => CartItem | undefined
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const { user } = useAuth()

  // Load cart from localStorage on mount
  useEffect(() => {
    if (user) {
      const savedCart = localStorage.getItem(`craftsy-cart-${user.id}`)
      if (savedCart) {
        try {
          setItems(JSON.parse(savedCart))
        } catch (error) {
          console.error("Failed to load cart:", error)
        }
      }
    } else {
      setItems([])
    }
  }, [user])

  // Save cart to localStorage whenever items change
  useEffect(() => {
    if (user && items.length >= 0) {
      localStorage.setItem(`craftsy-cart-${user.id}`, JSON.stringify(items))
    }
  }, [items, user])

  const addToCart = async (newItem: Omit<CartItem, "id">): Promise<{ success: boolean; message: string }> => {
    if (!user) {
      return { success: false, message: "Please sign in to add items to cart" }
    }

    if (!newItem.inStock) {
      return { success: false, message: "This item is currently out of stock" }
    }

    // Check if item with same customization already exists
    const existingItemIndex = items.findIndex(
      (item) =>
        item.productId === newItem.productId &&
        JSON.stringify(item.customization) === JSON.stringify(newItem.customization),
    )

    if (existingItemIndex >= 0) {
      const existingItem = items[existingItemIndex]
      const newQuantity = existingItem.quantity + newItem.quantity

      if (newQuantity > existingItem.maxQuantity) {
        return {
          success: false,
          message: `Cannot add more than ${existingItem.maxQuantity} items`,
        }
      }

      // Update quantity of existing item
      const updatedItems = [...items]
      updatedItems[existingItemIndex] = {
        ...existingItem,
        quantity: newQuantity,
      }
      setItems(updatedItems)
      return { success: true, message: "Cart updated successfully" }
    } else {
      // Add new item
      const cartItem: CartItem = {
        ...newItem,
        id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      }
      setItems((prev) => [...prev, cartItem])
      return { success: true, message: "Item added to cart" }
    }
  }

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId))
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          const newQuantity = Math.min(quantity, item.maxQuantity)
          return { ...item, quantity: newQuantity }
        }
        return item
      }),
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const isInCart = (productId: number, customization?: CartItem["customization"]): boolean => {
    return items.some(
      (item) =>
        item.productId === productId &&
        (!customization || JSON.stringify(item.customization) === JSON.stringify(customization)),
    )
  }

  const getCartItem = (productId: number, customization?: CartItem["customization"]): CartItem | undefined => {
    return items.find(
      (item) =>
        item.productId === productId &&
        (!customization || JSON.stringify(item.customization) === JSON.stringify(customization)),
    )
  }

  // Calculations
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.18 // 18% GST
  const shipping = subtotal > 2000 ? 0 : 99 // Free shipping above ₹2000
  const totalPrice = subtotal + tax + shipping

  const value: CartContextType = {
    items,
    totalItems,
    totalPrice,
    subtotal,
    tax,
    shipping,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getCartItem,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
