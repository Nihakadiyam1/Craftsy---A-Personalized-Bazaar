"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Review {
  id: string
  productId: number
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  comment: string
  images?: string[]
  verified: boolean
  helpful: number
  notHelpful: number
  createdAt: string
  updatedAt?: string
  status: "pending" | "approved" | "rejected"
  moderatorNote?: string
  orderVerified: boolean
  customization?: {
    color?: string
    size?: string
    pattern?: string
  }
}

export interface ProductRating {
  productId: number
  averageRating: number
  totalReviews: number
  ratingDistribution: {
    5: number
    4: number
    3: number
    2: number
    1: number
  }
  verifiedPurchases: number
}

export interface ReviewFilters {
  keyword?: string
  rating?: number[]
  verificationStatus?: "all" | "verified" | "unverified" | "purchaseVerified"
  sortBy?: "newest" | "oldest" | "highest" | "lowest" | "helpful" | "verified"
  dateRange?: {
    start?: string
    end?: string
  }
  hasImages?: boolean
  hasCustomization?: boolean
}

interface ReviewContextType {
  reviews: Review[]
  productRatings: ProductRating[]
  isLoading: boolean
  getProductReviews: (productId: number, filters?: ReviewFilters) => Review[]
  getProductRating: (productId: number) => ProductRating | null
  addReview: (
    review: Omit<Review, "id" | "createdAt" | "helpful" | "notHelpful" | "status">,
  ) => Promise<{ success: boolean; message: string }>
  updateReview: (reviewId: string, updates: Partial<Review>) => Promise<{ success: boolean; message: string }>
  deleteReview: (reviewId: string) => Promise<{ success: boolean; message: string }>
  markHelpful: (reviewId: string, helpful: boolean) => void
  getUserReview: (productId: number, userId: string) => Review | null
  moderateReview: (reviewId: string, status: "approved" | "rejected", note?: string) => Promise<{ success: boolean }>
  getPendingReviews: () => Review[]
  reportReview: (reviewId: string, reason: string) => Promise<{ success: boolean }>
  filterReviews: (reviews: Review[], filters: ReviewFilters) => Review[]
  getFilterStats: (productId: number) => {
    totalReviews: number
    verifiedReviews: number
    purchaseVerifiedReviews: number
    reviewsWithImages: number
    reviewsWithCustomization: number
    ratingCounts: { [key: number]: number }
  }
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined)

// Mock reviews data with more diverse content for filtering
const mockReviews: Review[] = [
  {
    id: "review_1",
    productId: 1,
    userId: "1",
    userName: "Priya Sharma",
    userAvatar: "/placeholder.svg?height=40&width=40&text=PS",
    rating: 5,
    title: "Absolutely Beautiful Kurta!",
    comment:
      "The embroidery work is exquisite and the fabric quality is amazing. Priya ji did an excellent job with the customization. The colors are vibrant and exactly as I requested. The delivery was fast and packaging was perfect. Highly recommend this artisan!",
    images: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
    verified: true,
    helpful: 12,
    notHelpful: 1,
    createdAt: "2024-01-15T10:30:00Z",
    status: "approved",
    orderVerified: true,
    customization: {
      color: "Red",
      size: "M",
      pattern: "Floral",
    },
  },
  {
    id: "review_2",
    productId: 1,
    userId: "3",
    userName: "Anjali Gupta",
    userAvatar: "/placeholder.svg?height=40&width=40&text=AG",
    rating: 4,
    title: "Great Quality, Slight Delay",
    comment:
      "The kurta is beautiful and well-made. The only issue was it took a bit longer than expected to arrive, but the quality makes up for it. The embroidery is detailed and the fit is perfect. Good value for money.",
    verified: true,
    helpful: 8,
    notHelpful: 0,
    createdAt: "2024-01-10T14:20:00Z",
    status: "approved",
    orderVerified: true,
    customization: {
      color: "Blue",
      size: "L",
      pattern: "Traditional",
    },
  },
  {
    id: "review_3",
    productId: 2,
    userId: "4",
    userName: "Meera Devi",
    userAvatar: "/placeholder.svg?height=40&width=40&text=MD",
    rating: 5,
    title: "Stunning Silver Work",
    comment:
      "Rajesh Kumar's craftsmanship is outstanding. The silver necklace is beautifully designed and the finish is perfect. Received many compliments when I wore it to a wedding. Fast shipping and excellent customer service.",
    verified: true,
    helpful: 15,
    notHelpful: 0,
    createdAt: "2024-01-08T16:45:00Z",
    status: "approved",
    orderVerified: true,
  },
  {
    id: "review_4",
    productId: 1,
    userId: "5",
    userName: "Rahul Singh",
    userAvatar: "/placeholder.svg?height=40&width=40&text=RS",
    rating: 3,
    title: "Good but could be better",
    comment:
      "The kurta is decent quality but the color was slightly different from what I expected. The embroidery work is good though. Customer service was responsive when I contacted them about the color issue.",
    verified: false,
    helpful: 3,
    notHelpful: 2,
    createdAt: "2024-01-05T12:15:00Z",
    status: "approved",
    orderVerified: false,
  },
  {
    id: "review_5",
    productId: 1,
    userId: "6",
    userName: "Kavita Patel",
    userAvatar: "/placeholder.svg?height=40&width=40&text=KP",
    rating: 5,
    title: "Perfect for Wedding Season",
    comment:
      "Ordered this for my sister's wedding and it was perfect! The fabric quality is excellent and the embroidery is so intricate. The customization options were great and the artisan was very helpful with suggestions. Fast delivery too!",
    images: ["/placeholder.svg?height=200&width=200"],
    verified: true,
    helpful: 9,
    notHelpful: 0,
    createdAt: "2024-01-12T09:30:00Z",
    status: "approved",
    orderVerified: true,
    customization: {
      color: "Golden",
      size: "S",
      pattern: "Wedding Special",
    },
  },
  {
    id: "review_6",
    productId: 1,
    userId: "7",
    userName: "Deepak Kumar",
    userAvatar: "/placeholder.svg?height=40&width=40&text=DK",
    rating: 2,
    title: "Not as expected",
    comment:
      "The product quality was not as good as shown in pictures. The fabric feels cheap and the embroidery is not as detailed. Disappointed with the purchase. Customer service needs improvement.",
    verified: false,
    helpful: 1,
    notHelpful: 5,
    createdAt: "2024-01-03T18:20:00Z",
    status: "approved",
    orderVerified: false,
  },
  {
    id: "review_7",
    productId: 2,
    userId: "8",
    userName: "Sunita Agarwal",
    userAvatar: "/placeholder.svg?height=40&width=40&text=SA",
    rating: 4,
    title: "Beautiful craftsmanship",
    comment:
      "The silver work is really beautiful and the design is unique. The quality is good but the delivery took longer than expected. Overall satisfied with the purchase and would recommend to others.",
    images: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
    verified: true,
    helpful: 6,
    notHelpful: 1,
    createdAt: "2024-01-07T11:45:00Z",
    status: "approved",
    orderVerified: true,
  },
  {
    id: "review_8",
    productId: 1,
    userId: "9",
    userName: "Ravi Mehta",
    userAvatar: "/placeholder.svg?height=40&width=40&text=RM",
    rating: 1,
    title: "Poor quality and service",
    comment:
      "Very disappointed with this purchase. The fabric quality is poor and the colors are faded. The embroidery is coming off after just one wash. Would not recommend this product or seller.",
    verified: false,
    helpful: 0,
    notHelpful: 8,
    createdAt: "2024-01-01T15:30:00Z",
    status: "approved",
    orderVerified: false,
  },
]

export function ReviewProvider({ children }: { children: React.ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(mockReviews)
  const [productRatings, setProductRatings] = useState<ProductRating[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Calculate product ratings whenever reviews change
  useEffect(() => {
    const calculateRatings = () => {
      const ratingsMap = new Map<number, ProductRating>()

      reviews.forEach((review) => {
        if (review.status !== "approved") return

        const existing = ratingsMap.get(review.productId) || {
          productId: review.productId,
          averageRating: 0,
          totalReviews: 0,
          ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
          verifiedPurchases: 0,
        }

        existing.totalReviews++
        existing.ratingDistribution[review.rating as keyof typeof existing.ratingDistribution]++
        if (review.orderVerified) {
          existing.verifiedPurchases++
        }

        ratingsMap.set(review.productId, existing)
      })

      // Calculate average ratings
      const ratings = Array.from(ratingsMap.values()).map((rating) => {
        const totalRating = Object.entries(rating.ratingDistribution).reduce(
          (sum, [stars, count]) => sum + Number.parseInt(stars) * count,
          0,
        )
        rating.averageRating = rating.totalReviews > 0 ? totalRating / rating.totalReviews : 0
        return rating
      })

      setProductRatings(ratings)
    }

    calculateRatings()
  }, [reviews])

  const filterReviews = (reviews: Review[], filters: ReviewFilters): Review[] => {
    let filtered = [...reviews]

    // Filter by keyword
    if (filters.keyword && filters.keyword.trim()) {
      const keyword = filters.keyword.toLowerCase().trim()
      filtered = filtered.filter((review) => {
        const searchableText = [
          review.title,
          review.comment,
          review.userName,
          review.customization?.color,
          review.customization?.size,
          review.customization?.pattern,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()

        return searchableText.includes(keyword)
      })
    }

    // Filter by rating
    if (filters.rating && filters.rating.length > 0) {
      filtered = filtered.filter((review) => filters.rating!.includes(review.rating))
    }

    // Filter by verification status
    if (filters.verificationStatus && filters.verificationStatus !== "all") {
      switch (filters.verificationStatus) {
        case "verified":
          filtered = filtered.filter((review) => review.verified)
          break
        case "unverified":
          filtered = filtered.filter((review) => !review.verified)
          break
        case "purchaseVerified":
          filtered = filtered.filter((review) => review.orderVerified)
          break
      }
    }

    // Filter by images
    if (filters.hasImages !== undefined) {
      filtered = filtered.filter((review) => {
        const hasImages = review.images && review.images.length > 0
        return filters.hasImages ? hasImages : !hasImages
      })
    }

    // Filter by customization
    if (filters.hasCustomization !== undefined) {
      filtered = filtered.filter((review) => {
        const hasCustomization = review.customization && Object.values(review.customization).some((v) => v)
        return filters.hasCustomization ? hasCustomization : !hasCustomization
      })
    }

    // Filter by date range
    if (filters.dateRange?.start || filters.dateRange?.end) {
      filtered = filtered.filter((review) => {
        const reviewDate = new Date(review.createdAt)
        const startDate = filters.dateRange?.start ? new Date(filters.dateRange.start) : null
        const endDate = filters.dateRange?.end ? new Date(filters.dateRange.end) : null

        if (startDate && reviewDate < startDate) return false
        if (endDate && reviewDate > endDate) return false
        return true
      })
    }

    // Sort reviews
    if (filters.sortBy) {
      filtered.sort((a, b) => {
        switch (filters.sortBy) {
          case "newest":
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          case "oldest":
            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          case "highest":
            return b.rating - a.rating
          case "lowest":
            return a.rating - b.rating
          case "helpful":
            return b.helpful - a.helpful
          case "verified":
            // Verified purchases first, then verified users, then others
            const aScore = (a.orderVerified ? 2 : 0) + (a.verified ? 1 : 0)
            const bScore = (b.orderVerified ? 2 : 0) + (b.verified ? 1 : 0)
            return bScore - aScore
          default:
            return 0
        }
      })
    }

    return filtered
  }

  const getProductReviews = (productId: number, filters?: ReviewFilters): Review[] => {
    const productReviews = reviews.filter((review) => review.productId === productId && review.status === "approved")

    if (filters) {
      return filterReviews(productReviews, filters)
    }

    return productReviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  const getProductRating = (productId: number): ProductRating | null => {
    return productRatings.find((rating) => rating.productId === productId) || null
  }

  const getFilterStats = (productId: number) => {
    const productReviews = reviews.filter((review) => review.productId === productId && review.status === "approved")

    const stats = {
      totalReviews: productReviews.length,
      verifiedReviews: productReviews.filter((r) => r.verified).length,
      purchaseVerifiedReviews: productReviews.filter((r) => r.orderVerified).length,
      reviewsWithImages: productReviews.filter((r) => r.images && r.images.length > 0).length,
      reviewsWithCustomization: productReviews.filter(
        (r) => r.customization && Object.values(r.customization).some((v) => v),
      ).length,
      ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    }

    productReviews.forEach((review) => {
      stats.ratingCounts[review.rating]++
    })

    return stats
  }

  const addReview = async (
    reviewData: Omit<Review, "id" | "createdAt" | "helpful" | "notHelpful" | "status">,
  ): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Check if user already reviewed this product
      const existingReview = reviews.find(
        (review) => review.productId === reviewData.productId && review.userId === reviewData.userId,
      )

      if (existingReview) {
        return { success: false, message: "You have already reviewed this product" }
      }

      const newReview: Review = {
        ...reviewData,
        id: `review_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        helpful: 0,
        notHelpful: 0,
        status: "pending", // Reviews need moderation
      }

      setReviews((prev) => [...prev, newReview])
      return { success: true, message: "Review submitted for moderation" }
    } catch (error) {
      console.error("Add review error:", error)
      return { success: false, message: "Failed to submit review" }
    } finally {
      setIsLoading(false)
    }
  }

  const updateReview = async (
    reviewId: string,
    updates: Partial<Review>,
  ): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const reviewIndex = reviews.findIndex((review) => review.id === reviewId)
      if (reviewIndex === -1) {
        return { success: false, message: "Review not found" }
      }

      const updatedReview = {
        ...reviews[reviewIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
        status: "pending" as const, // Re-submit for moderation after edit
      }

      setReviews((prev) => prev.map((r, index) => (index === reviewIndex ? updatedReview : r)))
      return { success: true, message: "Review updated successfully" }
    } catch (error) {
      console.error("Update review error:", error)
      return { success: false, message: "Failed to update review" }
    } finally {
      setIsLoading(false)
    }
  }

  const deleteReview = async (reviewId: string): Promise<{ success: boolean; message: string }> => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      const review = reviews.find((review) => review.id === reviewId)
      if (!review) {
        return { success: false, message: "Review not found" }
      }

      setReviews((prev) => prev.filter((r) => r.id !== reviewId))
      return { success: true, message: "Review deleted successfully" }
    } catch (error) {
      console.error("Delete review error:", error)
      return { success: false, message: "Failed to delete review" }
    } finally {
      setIsLoading(false)
    }
  }

  const markHelpful = (reviewId: string, helpful: boolean) => {
    setReviews((prev) =>
      prev.map((review) => {
        if (review.id === reviewId) {
          return {
            ...review,
            helpful: helpful ? review.helpful + 1 : review.helpful,
            notHelpful: !helpful ? review.notHelpful + 1 : review.notHelpful,
          }
        }
        return review
      }),
    )
  }

  const getUserReview = (productId: number, userId: string): Review | null => {
    return reviews.find((review) => review.productId === productId && review.userId === userId) || null
  }

  const moderateReview = async (
    reviewId: string,
    status: "approved" | "rejected",
    note?: string,
  ): Promise<{ success: boolean }> => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      setReviews((prev) =>
        prev.map((review) => {
          if (review.id === reviewId) {
            return {
              ...review,
              status,
              moderatorNote: note,
              updatedAt: new Date().toISOString(),
            }
          }
          return review
        }),
      )

      return { success: true }
    } catch (error) {
      console.error("Moderate review error:", error)
      return { success: false }
    } finally {
      setIsLoading(false)
    }
  }

  const getPendingReviews = (): Review[] => {
    return reviews.filter((review) => review.status === "pending")
  }

  const reportReview = async (reviewId: string, reason: string): Promise<{ success: boolean }> => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      // In a real app, this would send a report to moderators
      console.log(`Review ${reviewId} reported for: ${reason}`)

      return { success: true }
    } catch (error) {
      console.error("Report review error:", error)
      return { success: false }
    } finally {
      setIsLoading(false)
    }
  }

  const value: ReviewContextType = {
    reviews,
    productRatings,
    isLoading,
    getProductReviews,
    getProductRating,
    addReview,
    updateReview,
    deleteReview,
    markHelpful,
    getUserReview,
    moderateReview,
    getPendingReviews,
    reportReview,
    filterReviews,
    getFilterStats,
  }

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>
}

export function useReviews() {
  const context = useContext(ReviewContext)
  if (context === undefined) {
    throw new Error("useReviews must be used within a ReviewProvider")
  }
  return context
}
