import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

// Validation schemas
const ReviewFilterSchema = z.object({
  productId: z.string().optional(),
  userId: z.string().optional(),
  rating: z.array(z.number().min(1).max(5)).optional(),
  verificationStatus: z.enum(["all", "verified", "unverified", "purchaseVerified"]).optional(),
  hasImages: z.boolean().optional(),
  hasCustomization: z.boolean().optional(),
  keyword: z.string().optional(),
  sortBy: z.enum(["newest", "oldest", "highest", "lowest", "helpful", "verified"]).optional(),
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  dateRange: z
    .object({
      start: z.string().optional(),
      end: z.string().optional(),
    })
    .optional(),
})

const CreateReviewSchema = z.object({
  productId: z.number(),
  rating: z.number().min(1).max(5),
  title: z.string().min(1).max(200),
  comment: z.string().min(10).max(2000),
  images: z.array(z.string().url()).optional(),
  customization: z
    .object({
      color: z.string().optional(),
      size: z.string().optional(),
      pattern: z.string().optional(),
    })
    .optional(),
})

// Mock database functions
async function getReviews(filters: any) {
  // Simulate database query
  await new Promise((resolve) => setTimeout(resolve, 100))

  const mockReviews = [
    {
      id: "review_1",
      productId: 1,
      userId: "user_1",
      userName: "Priya Sharma",
      userAvatar: "/placeholder.svg?height=40&width=40&text=PS",
      rating: 5,
      title: "Absolutely Beautiful Kurta!",
      comment:
        "The embroidery work is exquisite and the fabric quality is amazing. Priya ji did an excellent job with the customization.",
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
      productId: 1,
      userId: "user_2",
      userName: "Anjali Gupta",
      userAvatar: "/placeholder.svg?height=40&width=40&text=AG",
      rating: 4,
      title: "Great Quality, Slight Delay",
      comment: "The kurta is beautiful and well-made. The only issue was it took a bit longer than expected to arrive.",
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
  ]

  // Apply filters
  let filteredReviews = mockReviews

  if (filters.productId) {
    filteredReviews = filteredReviews.filter((r) => r.productId.toString() === filters.productId)
  }

  if (filters.rating && filters.rating.length > 0) {
    filteredReviews = filteredReviews.filter((r) => filters.rating.includes(r.rating))
  }

  if (filters.keyword) {
    const keyword = filters.keyword.toLowerCase()
    filteredReviews = filteredReviews.filter(
      (r) =>
        r.title.toLowerCase().includes(keyword) ||
        r.comment.toLowerCase().includes(keyword) ||
        r.userName.toLowerCase().includes(keyword),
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
          return (b.orderVerified ? 1 : 0) - (a.orderVerified ? 1 : 0)
        default:
          return 0
      }
    })
  }

  // Apply pagination
  const startIndex = (filters.page - 1) * filters.limit
  const endIndex = startIndex + filters.limit
  const paginatedReviews = filteredReviews.slice(startIndex, endIndex)

  return {
    reviews: paginatedReviews,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total: filteredReviews.length,
      totalPages: Math.ceil(filteredReviews.length / filters.limit),
    },
  }
}

async function createReview(reviewData: any, userId: string) {
  // Simulate database insertion
  await new Promise((resolve) => setTimeout(resolve, 200))

  const newReview = {
    id: `review_${Date.now()}`,
    ...reviewData,
    userId,
    userName: "Current User", // Would fetch from user session
    userAvatar: "/placeholder.svg?height=40&width=40&text=CU",
    verified: true,
    helpful: 0,
    notHelpful: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: "pending",
    orderVerified: false,
  }

  return newReview
}

// GET /api/reviews - Get reviews with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    // Parse query parameters
    const filters = {
      productId: searchParams.get("productId") || undefined,
      userId: searchParams.get("userId") || undefined,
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
      dateRange: {
        start: searchParams.get("dateStart") || undefined,
        end: searchParams.get("dateEnd") || undefined,
      },
    }

    // Validate filters
    const validatedFilters = ReviewFilterSchema.parse(filters)

    // Get reviews from database
    const result = await getReviews(validatedFilters)

    return NextResponse.json({
      success: true,
      data: result.reviews,
      pagination: result.pagination,
      filters: validatedFilters,
    })
  } catch (error) {
    console.error("GET /api/reviews error:", error)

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

// POST /api/reviews - Create a new review
export async function POST(request: NextRequest) {
  try {
    // Check authentication (mock)
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        {
          success: false,
          error: "Authentication required",
        },
        { status: 401 },
      )
    }

    // Mock user ID extraction from token
    const userId = "user_current" // Would extract from JWT token

    // Parse request body
    const body = await request.json()

    // Validate review data
    const validatedData = CreateReviewSchema.parse(body)

    // Check rate limiting (mock)
    // In production, implement proper rate limiting

    // Create review
    const newReview = await createReview(validatedData, userId)

    return NextResponse.json(
      {
        success: true,
        data: newReview,
        message: "Review created successfully and submitted for moderation",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/reviews error:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid review data",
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
