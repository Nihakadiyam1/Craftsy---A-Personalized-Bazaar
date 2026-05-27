import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const PendingReviewsQuerySchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  sortBy: z.enum(["newest", "oldest", "rating", "priority"]).default("newest"),
  filterBy: z.enum(["all", "flagged", "reported", "new"]).default("all"),
})

async function getPendingReviews(filters: any) {
  // Simulate database query
  await new Promise((resolve) => setTimeout(resolve, 150))

  const mockPendingReviews = [
    {
      id: "review_pending_1",
      productId: 1,
      productName: "Handwoven Silk Saree",
      userId: "user_new_1",
      userName: "Neha Gupta",
      userAvatar: "/placeholder.svg?height=40&width=40&text=NG",
      rating: 5,
      title: "Amazing quality and fast delivery!",
      comment:
        "I'm so happy with this purchase. The saree is even more beautiful in person and the quality is outstanding. The artisan was very responsive to my questions.",
      images: ["/placeholder.svg?height=200&width=200"],
      verified: true,
      orderVerified: true,
      createdAt: "2024-01-20T14:30:00Z",
      flags: [],
      priority: "normal",
      autoModerationScore: 0.95,
      customization: {
        color: "Royal Blue",
        size: "Free Size",
        pattern: "Traditional",
      },
    },
    {
      id: "review_pending_2",
      productId: 2,
      productName: "Silver Jewelry Set",
      userId: "user_new_2",
      userName: "Rajesh Patel",
      userAvatar: "/placeholder.svg?height=40&width=40&text=RP",
      rating: 2,
      title: "Not satisfied with the quality",
      comment:
        "The jewelry looks different from the photos and the silver seems to be of lower quality than expected. Disappointed with this purchase.",
      verified: false,
      orderVerified: false,
      createdAt: "2024-01-20T12:15:00Z",
      flags: ["quality_concern", "photo_mismatch"],
      priority: "high",
      autoModerationScore: 0.65,
      reportCount: 0,
    },
    {
      id: "review_pending_3",
      productId: 1,
      productName: "Handwoven Silk Saree",
      userId: "user_new_3",
      userName: "Suspicious User",
      userAvatar: "/placeholder.svg?height=40&width=40&text=SU",
      rating: 1,
      title: "Terrible product and service",
      comment:
        "This is the worst purchase I've ever made. Complete waste of money. The seller is a fraud and the product is fake. Don't buy from here!!!",
      verified: false,
      orderVerified: false,
      createdAt: "2024-01-20T10:45:00Z",
      flags: ["spam_suspected", "inappropriate_language", "fake_review"],
      priority: "urgent",
      autoModerationScore: 0.15,
      reportCount: 2,
    },
    {
      id: "review_pending_4",
      productId: 3,
      productName: "Embroidered Kurta",
      userId: "user_new_4",
      userName: "Priyanka Singh",
      userAvatar: "/placeholder.svg?height=40&width=40&text=PS",
      rating: 4,
      title: "Good product with minor issues",
      comment:
        "The kurta is well-made and the embroidery is beautiful. However, the delivery took longer than expected and the color is slightly different from the website photos.",
      images: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
      verified: true,
      orderVerified: true,
      createdAt: "2024-01-20T09:20:00Z",
      flags: ["delivery_complaint"],
      priority: "normal",
      autoModerationScore: 0.85,
      customization: {
        color: "Maroon",
        size: "L",
        pattern: "Floral",
      },
    },
  ]

  // Apply filters
  let filteredReviews = mockPendingReviews

  if (filters.filterBy !== "all") {
    switch (filters.filterBy) {
      case "flagged":
        filteredReviews = filteredReviews.filter((r) => r.flags.length > 0)
        break
      case "reported":
        filteredReviews = filteredReviews.filter((r) => r.reportCount > 0)
        break
      case "new":
        filteredReviews = filteredReviews.filter((r) => r.flags.length === 0 && r.reportCount === 0)
        break
    }
  }

  // Apply sorting
  filteredReviews.sort((a, b) => {
    switch (filters.sortBy) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case "oldest":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      case "rating":
        return a.rating - b.rating
      case "priority":
        const priorityOrder = { urgent: 3, high: 2, normal: 1 }
        return (
          priorityOrder[b.priority as keyof typeof priorityOrder] -
          priorityOrder[a.priority as keyof typeof priorityOrder]
        )
      default:
        return 0
    }
  })

  // Apply pagination
  const startIndex = (filters.page - 1) * filters.limit
  const endIndex = startIndex + filters.limit
  const paginatedReviews = filteredReviews.slice(startIndex, endIndex)

  return {
    reviews: paginatedReviews,
    summary: {
      total: mockPendingReviews.length,
      flagged: mockPendingReviews.filter((r) => r.flags.length > 0).length,
      reported: mockPendingReviews.filter((r) => r.reportCount > 0).length,
      urgent: mockPendingReviews.filter((r) => r.priority === "urgent").length,
      high: mockPendingReviews.filter((r) => r.priority === "high").length,
    },
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total: filteredReviews.length,
      totalPages: Math.ceil(filteredReviews.length / filters.limit),
    },
  }
}

// GET /api/admin/reviews/pending - Get pending reviews for moderation
export async function GET(request: NextRequest) {
  try {
    // Check admin authentication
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

    // Mock admin check
    const isAdmin = true // Would extract from JWT token
    if (!isAdmin) {
      return NextResponse.json(
        {
          success: false,
          error: "Admin access required",
        },
        { status: 403 },
      )
    }

    const { searchParams } = new URL(request.url)

    // Parse query parameters
    const filters = {
      page: Number(searchParams.get("page")) || 1,
      limit: Number(searchParams.get("limit")) || 20,
      sortBy: searchParams.get("sortBy") || "newest",
      filterBy: searchParams.get("filterBy") || "all",
    }

    // Validate filters
    const validatedFilters = PendingReviewsQuerySchema.parse(filters)

    // Get pending reviews
    const result = await getPendingReviews(validatedFilters)

    return NextResponse.json({
      success: true,
      data: result.reviews,
      summary: result.summary,
      pagination: result.pagination,
      filters: validatedFilters,
    })
  } catch (error) {
    console.error("GET /api/admin/reviews/pending error:", error)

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
