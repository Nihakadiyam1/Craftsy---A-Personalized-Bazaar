"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useAuth } from "./AuthContext"

export interface WishlistItem {
  id: string
  productId: number
  name: string
  price: number
  originalPrice?: number
  image: string
  artisan: string
  rating: number
  reviews: number
  deliveryTime: string
  category: string
  isCustomizable: boolean
  inStock: boolean
  addedDate: string
  notes?: string
  priceHistory?: Array<{ price: number; date: string }>
}

export interface Wishlist {
  id: string
  name: string
  description?: string
  items: WishlistItem[]
  isDefault: boolean
  createdDate: string
  isPublic: boolean
  shareId?: string
}

interface WishlistContextType {
  wishlists: Wishlist[]
  activeWishlist: Wishlist | null
  totalItems: number
  createWishlist: (name: string, description?: string) => Promise<{ success: boolean; wishlist?: Wishlist }>
  deleteWishlist: (wishlistId: string) => Promise<{ success: boolean }>
  setActiveWishlist: (wishlistId: string) => void
  addToWishlist: (
    item: Omit<WishlistItem, "id" | "addedDate">,
    wishlistId?: string,
  ) => Promise<{ success: boolean; message: string }>
  removeFromWishlist: (itemId: string, wishlistId?: string) => void
  moveToWishlist: (itemId: string, fromWishlistId: string, toWishlistId: string) => void
  updateItemNotes: (itemId: string, notes: string, wishlistId?: string) => void
  isInWishlist: (productId: number) => boolean
  getWishlistItem: (productId: number) => { item: WishlistItem; wishlist: Wishlist } | null
  shareWishlist: (wishlistId: string) => Promise<{ success: boolean; shareUrl?: string }>
  getSharedWishlist: (shareId: string) => Promise<{ success: boolean; wishlist?: Wishlist }>
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlists, setWishlists] = useState<Wishlist[]>([])
  const [activeWishlist, setActiveWishlistState] = useState<Wishlist | null>(null)
  const { user } = useAuth()

  // Load wishlists from localStorage on mount
  useEffect(() => {
    if (user) {
      const savedWishlists = localStorage.getItem(`craftsy-wishlists-${user.id}`)
      if (savedWishlists) {
        try {
          const parsedWishlists = JSON.parse(savedWishlists)
          setWishlists(parsedWishlists)
          // Set default wishlist as active
          const defaultWishlist = parsedWishlists.find((w: Wishlist) => w.isDefault)
          if (defaultWishlist) {
            setActiveWishlistState(defaultWishlist)
          }
        } catch (error) {
          console.error("Failed to load wishlists:", error)
          createDefaultWishlist()
        }
      } else {
        createDefaultWishlist()
      }
    } else {
      setWishlists([])
      setActiveWishlistState(null)
    }
  }, [user])

  // Save wishlists to localStorage whenever they change
  useEffect(() => {
    if (user && wishlists.length >= 0) {
      localStorage.setItem(`craftsy-wishlists-${user.id}`, JSON.stringify(wishlists))
    }
  }, [wishlists, user])

  const createDefaultWishlist = () => {
    const defaultWishlist: Wishlist = {
      id: `wishlist_default_${Date.now()}`,
      name: "My Wishlist",
      description: "Your favorite items",
      items: [],
      isDefault: true,
      createdDate: new Date().toISOString(),
      isPublic: false,
    }
    setWishlists([defaultWishlist])
    setActiveWishlistState(defaultWishlist)
  }

  const createWishlist = async (
    name: string,
    description?: string,
  ): Promise<{ success: boolean; wishlist?: Wishlist }> => {
    if (!user) {
      return { success: false }
    }

    const newWishlist: Wishlist = {
      id: `wishlist_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      description: description?.trim(),
      items: [],
      isDefault: false,
      createdDate: new Date().toISOString(),
      isPublic: false,
    }

    setWishlists((prev) => [...prev, newWishlist])
    return { success: true, wishlist: newWishlist }
  }

  const deleteWishlist = async (wishlistId: string): Promise<{ success: boolean }> => {
    const wishlist = wishlists.find((w) => w.id === wishlistId)
    if (!wishlist || wishlist.isDefault) {
      return { success: false }
    }

    setWishlists((prev) => prev.filter((w) => w.id !== wishlistId))

    // If deleted wishlist was active, switch to default
    if (activeWishlist?.id === wishlistId) {
      const defaultWishlist = wishlists.find((w) => w.isDefault)
      setActiveWishlistState(defaultWishlist || null)
    }

    return { success: true }
  }

  const setActiveWishlist = (wishlistId: string) => {
    const wishlist = wishlists.find((w) => w.id === wishlistId)
    if (wishlist) {
      setActiveWishlistState(wishlist)
    }
  }

  const addToWishlist = async (
    newItem: Omit<WishlistItem, "id" | "addedDate">,
    wishlistId?: string,
  ): Promise<{ success: boolean; message: string }> => {
    if (!user) {
      return { success: false, message: "Please sign in to add items to wishlist" }
    }

    const targetWishlistId = wishlistId || activeWishlist?.id
    if (!targetWishlistId) {
      return { success: false, message: "No wishlist selected" }
    }

    // Check if item already exists in any wishlist
    const existingItem = getWishlistItem(newItem.productId)
    if (existingItem) {
      return {
        success: false,
        message: `Item already in "${existingItem.wishlist.name}"`,
      }
    }

    const wishlistItem: WishlistItem = {
      ...newItem,
      id: `wishlist_item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      addedDate: new Date().toISOString(),
    }

    setWishlists((prev) =>
      prev.map((wishlist) => {
        if (wishlist.id === targetWishlistId) {
          return {
            ...wishlist,
            items: [...wishlist.items, wishlistItem],
          }
        }
        return wishlist
      }),
    )

    return { success: true, message: "Added to wishlist" }
  }

  const removeFromWishlist = (itemId: string, wishlistId?: string) => {
    const targetWishlistId = wishlistId || activeWishlist?.id
    if (!targetWishlistId) return

    setWishlists((prev) =>
      prev.map((wishlist) => {
        if (wishlist.id === targetWishlistId) {
          return {
            ...wishlist,
            items: wishlist.items.filter((item) => item.id !== itemId),
          }
        }
        return wishlist
      }),
    )
  }

  const moveToWishlist = (itemId: string, fromWishlistId: string, toWishlistId: string) => {
    let itemToMove: WishlistItem | null = null

    // Remove from source wishlist
    setWishlists((prev) =>
      prev.map((wishlist) => {
        if (wishlist.id === fromWishlistId) {
          const item = wishlist.items.find((i) => i.id === itemId)
          if (item) {
            itemToMove = item
          }
          return {
            ...wishlist,
            items: wishlist.items.filter((item) => item.id !== itemId),
          }
        }
        return wishlist
      }),
    )

    // Add to target wishlist
    if (itemToMove) {
      setWishlists((prev) =>
        prev.map((wishlist) => {
          if (wishlist.id === toWishlistId) {
            return {
              ...wishlist,
              items: [...wishlist.items, itemToMove!],
            }
          }
          return wishlist
        }),
      )
    }
  }

  const updateItemNotes = (itemId: string, notes: string, wishlistId?: string) => {
    const targetWishlistId = wishlistId || activeWishlist?.id
    if (!targetWishlistId) return

    setWishlists((prev) =>
      prev.map((wishlist) => {
        if (wishlist.id === targetWishlistId) {
          return {
            ...wishlist,
            items: wishlist.items.map((item) => (item.id === itemId ? { ...item, notes } : item)),
          }
        }
        return wishlist
      }),
    )
  }

  const isInWishlist = (productId: number): boolean => {
    return wishlists.some((wishlist) => wishlist.items.some((item) => item.productId === productId))
  }

  const getWishlistItem = (productId: number): { item: WishlistItem; wishlist: Wishlist } | null => {
    for (const wishlist of wishlists) {
      const item = wishlist.items.find((item) => item.productId === productId)
      if (item) {
        return { item, wishlist }
      }
    }
    return null
  }

  const shareWishlist = async (wishlistId: string): Promise<{ success: boolean; shareUrl?: string }> => {
    const wishlist = wishlists.find((w) => w.id === wishlistId)
    if (!wishlist) {
      return { success: false }
    }

    const shareId = `share_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const shareUrl = `${window.location.origin}/wishlist/shared/${shareId}`

    setWishlists((prev) => prev.map((w) => (w.id === wishlistId ? { ...w, isPublic: true, shareId } : w)))

    return { success: true, shareUrl }
  }

  const getSharedWishlist = async (shareId: string): Promise<{ success: boolean; wishlist?: Wishlist }> => {
    // In a real app, this would fetch from a server
    const sharedWishlist = wishlists.find((w) => w.shareId === shareId)
    return { success: !!sharedWishlist, wishlist: sharedWishlist }
  }

  // Update active wishlist when wishlists change
  useEffect(() => {
    if (activeWishlist) {
      const updatedActiveWishlist = wishlists.find((w) => w.id === activeWishlist.id)
      if (updatedActiveWishlist) {
        setActiveWishlistState(updatedActiveWishlist)
      }
    }
  }, [wishlists])

  const totalItems = wishlists.reduce((sum, wishlist) => sum + wishlist.items.length, 0)

  const value: WishlistContextType = {
    wishlists,
    activeWishlist,
    totalItems,
    createWishlist,
    deleteWishlist,
    setActiveWishlist,
    addToWishlist,
    removeFromWishlist,
    moveToWishlist,
    updateItemNotes,
    isInWishlist,
    getWishlistItem,
    shareWishlist,
    getSharedWishlist,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
