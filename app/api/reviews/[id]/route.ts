import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const UpdateReviewSchema = z.object({
  rating: z.number().min(1).max(5).optional(),
  title: z.string().min(1).max(200).optional(),
  comment: z.string().min(10).max(2000).optional(),
  images: z.array(z.string().url()).optional(),
  customization: z
    .object({
      color: z.string().optional(),
      size: z.string().optional(),
      pattern: z.string().optional(),
    })
    .optional(),
})

async function getReviewById(reviewId: string) {
  // Simulate database query
  await new Promise((resolve) => setTimeout(resolve, 100))

  const mockReview = {
    id: reviewId,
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
  }

  return mockReview
}

async function updateReview(reviewId: string, updates: any, userId: string) {
  // Simulate database update
  await new Promise((resolve) => setTimeout(resolve, 150))

  const existingReview = await getReviewById(reviewId)

  if (existingReview.userId !== userId) {
    throw new Error("Unauthorized: Can only update your own reviews")
  }

  const updatedReview = {
    ...existingReview,
    ...updates,
    updatedAt: new Date().toISOString(),
    status: "pending", // Re-submit for moderation after edit
  }

  return updatedReview
}

async function deleteReview(reviewId: string, userId: string, isAdmin = false) {
  // Simulate database deletion
  await new Promise((resolve) => setTimeout(resolve, 100))

  const existingReview = await getReviewById(reviewId)

  if (!isAdmin && existingReview.userId !== userId) {
    throw new Error("Unauthorized: Can only delete your own reviews")
  }

  return { success: true, message: "Review deleted successfully" }
}

// GET /api/reviews/[id] - Get a specific review
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const review = await getReviewById(id)

    if (!review) {
      return NextResponse.json(
        {
          success: false,
          error: "Review not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      data: review,
    })
  } catch (error) {
    console.error(`GET /api/reviews/${params.id} error:`, error)

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}

// PUT /api/reviews/[id] - Update a specific review
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    // Check authentication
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
    const userId = "user_1" // Would extract from JWT token

    // Parse request body
    const body = await request.json()

    // Validate update data
    const validatedData = UpdateReviewSchema.parse(body)

    // Update review
    const updatedReview = await updateReview(id, validatedData, userId)

    return NextResponse.json({
      success: true,
      data: updatedReview,
      message: "Review updated successfully and resubmitted for moderation",
    })
  } catch (error) {
    console.error(`PUT /api/reviews/${params.id} error:`, error)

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

    if (error instanceof Error && error.message.includes("Unauthorized")) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 403 },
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

// DELETE /api/reviews/[id] - Delete a specific review
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    // Check authentication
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

    // Mock user ID and admin status extraction from token
    const userId = "user_1" // Would extract from JWT token
    const isAdmin = false // Would extract from JWT token

    // Delete review
    const result = await deleteReview(id, userId, isAdmin)

    return NextResponse.json({
      success: true,
      message: result.message,
    })
  } catch (error) {
    console.error(`DELETE /api/reviews/${params.id} error:`, error)

    if (error instanceof Error && error.message.includes("Unauthorized")) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 403 },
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
