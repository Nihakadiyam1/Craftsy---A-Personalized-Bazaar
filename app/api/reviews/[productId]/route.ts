import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const ProductReviewsSchema = z.object({
  rating: z.array(z.number().min(1).max(5)).optional(),
  verificationStatus: z.enum(["all", "verified", "unverified", "purchaseVerified"]).optional(),
  hasImages: z.boolean().optional(),
  hasCustomization: z.boolean().optional(),
  keyword: z.string().optional(),
  sortBy: z.enum(["newest", "oldest", "highest", "lowest", "helpful", "verified"]).optional(),
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
})

async function getProductReviews(productId: string, filters: any) {
  // Simulate database query
  await new Promise((resolve) => setTimeout(resolve, 100))

  const mockReviews = [
    {
      id: "review_1",
      productId: Number(productId),
      userId: "user_1",
      userName: "Priya Sharma",
      userAvatar: "/placeholder.svg?height=40&width=40&text=PS",
      rating: 5,
      title: "Absolutely Beautiful Kurta!",
      comment:
        "The embroidery work is exquisite and the fabric quality is amazing. Priya ji did an excellent job with the customization. The colors are vibrant and exactly as I requested. Highly recommend this artisan!",
      images: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
      verified: true,
      helpful: 12,
      notHelpful: 1,
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z",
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
      productId: Number(productId),
      userId: "user_2",
      userName: "Anjali Gupta",
      userAvatar: "/placeholder.svg?height=40&width=40&text=AG",
      rating: 4,
      title: "Great Quality, Slight Delay",
      comment:
        "The kurta is beautiful and well-made. The only issue was it took a bit longer than expected to arrive, but the quality makes up for it. The embroidery is detailed and the fit is perfect.",
      verified: true,
      helpful: 8,
      notHelpful: 0,
      createdAt: "2024-01-10T14:20:00Z",
      updatedAt: "2024-01-10T14:20:00Z",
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
      productId: Number(productId),
      userId: "user_3",
      userName: "Kavita Patel",
      userAvatar: "/placeholder.svg?height=40&width=40&text=KP",
      rating: 5,
      title: "Perfect for Wedding Season",
      comment:
        "Ordered this for my sister's wedding and it was perfect! The fabric quality is excellent and the embroidery is so intricate. The customization options were great and the artisan was very helpful with suggestions.",
      images: ["/placeholder.svg?height=200&width=200"],
      verified: true,
      helpful: 9,
      notHelpful: 0,
      createdAt: "2024-01-12T09:30:00Z",
      updatedAt: "2024-01-12T09:30:00Z",
      status: "approved",
      orderVerified: true,
      customization: {
        color: "Golden",
        size: "S",
        pattern: "Wedding Special",
      },
    },
  ]

  // Apply filters
  let filteredReviews = mockReviews.filter((r) => r.status === "approved")

  if (filters.rating && filters.rating.length > 0) {
    filteredReviews = filteredReviews.filter((r) => filters.rating.includes(r.rating))
  }

  if (filters.verificationStatus && filters.verificationStatus !== "all") {
    switch (filters.verificationStatus) {
      case "verified":
        filteredReviews = filteredReviews.filter((r) => r.verified)
        break
      case "unverified":
        filteredReviews = filteredReviews.filter((r) => !r.verified)
        break
      case "purchaseVerified":
        filteredReviews = filteredReviews.filter((r) => r.orderVerified)
        break
    }
  }

  if (filters.hasImages !== undefined) {
    filteredReviews = filteredReviews.filter((r) => (filters.hasImages ? r.images && r.images.length > 0 : true))
  }

  if (filters.hasCustomization !== undefined) {
    filteredReviews = filteredReviews.filter((r) => (filters.hasCustomization ? !!r.customization : true))
  }

  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase()
    filteredReviews = filteredReviews.filter(
      (r) =>
        r.title.toLowerCase().includes(keyword) ||
        r.comment.toLowerCase().includes(keyword) ||
        r.userName.toLowerCase().includes(keyword) ||
        (r.customization && Object.values(r.customization).some((v) => v?.toLowerCase().includes(keyword))),
    )
  }

  // Apply sorting
  if (filters.sortBy) {
    filteredReviews.sort((a, b) => {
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
          const aScore = (a.orderVerified ? 2 : 0) + (a.verified ? 1 : 0)
          const bScore = (b.orderVerified ? 2 : 0) + (b.verified ? 1 : 0)
          return bScore - aScore
        default:
          return 0
      }
    })
  }

  // Apply pagination
  const startIndex = (filters.page - 1) * filters.limit
  const endIndex = startIndex + filters.limit
  const paginatedReviews = filteredReviews.slice(startIndex, endIndex)

  // Calculate rating summary
  const ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  let totalRating = 0

  mockReviews.forEach((review) => {
    if (review.status === "approved") {
      ratingDistribution[review.rating as keyof typeof ratingDistribution]++
      totalRating += review.rating
    }
  })

  const approvedReviews = mockReviews.filter((r) => r.status === "approved")
  const averageRating = approvedReviews.length > 0 ? totalRating / approvedReviews.length : 0

  return {
    reviews: paginatedReviews,
    summary: {
      totalReviews: approvedReviews.length,
      averageRating: Math.round(averageRating * 10) / 10,
      ratingDistribution,
      verifiedPurchases: approvedReviews.filter((r) => r.orderVerified).length,
      reviewsWithImages: approvedReviews.filter((r) => r.images && r.images.length > 0).length,
      reviewsWithCustomization: approvedReviews.filter((r) => r.customization).length,
    },
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total: filteredReviews.length,
      totalPages: Math.ceil(filteredReviews.length / filters.limit),
    },
  }
}

// GET /api/reviews/[productId] - Get reviews for a specific product
export async function GET(request: NextRequest, { params }: { params: { productId: string } }) {
  try {
    const { productId } = params
    const { searchParams } = new URL(request.url)

    // Parse query parameters
    const filters = {
      rating: searchParams.get("rating") ? searchParams.get("rating")!.split(",").map(Number) : undefined,
      verificationStatus: searchParams.get("verificationStatus") || "all",
      hasImages: searchParams.get("hasImages") ? searchParams.get("hasImages") === "true" : undefined,
      hasCustomization: searchParams.get("hasCustomization")
        ? searchParams.get("hasCustomization") === "true"
        : undefined,
      keyword: searchParams.get("keyword") || undefined,
      sortBy: searchParams.get("sortBy") || "newest",
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
    }

    // Validate filters
    const validatedFilters = ProductReviewsSchema.parse(filters)

    // Get product reviews
    const result = await getProductReviews(productId, validatedFilters)

    return NextResponse.json({
      success: true,
      data: result.reviews,
      summary: result.summary,
      pagination: result.pagination,
      filters: validatedFilters,
    })
  } catch (error) {
    console.error(`GET /api/reviews/${params.productId} error:`, error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid query parameters",
          details: error.errors,
        },
        { status: 400 },
      )
    }

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}
