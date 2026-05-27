import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const HelpfulVoteSchema = z.object({
  helpful: z.boolean(),
})

async function recordHelpfulVote(reviewId: string, userId: string, helpful: boolean) {
  // Simulate database operation
  await new Promise((resolve) => setTimeout(resolve, 100))

  // In a real implementation, you would:
  // 1. Check if user already voted on this review
  // 2. Update or insert the vote
  // 3. Update the review's helpful/notHelpful counts

  const mockResult = {
    reviewId,
    userId,
    helpful,
    previousVote: null, // or previous vote if exists
    newHelpfulCount: helpful ? 13 : 12,
    newNotHelpfulCount: helpful ? 1 : 2,
  }

  return mockResult
}

// POST /api/reviews/[id]/helpful - Mark review as helpful or not helpful
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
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
    const userId = "user_current" // Would extract from JWT token

    // Parse request body
    const body = await request.json()

    // Validate vote data
    const { helpful } = HelpfulVoteSchema.parse(body)

    // Record the vote
    const result = await recordHelpfulVote(id, userId, helpful)

    return NextResponse.json({
      success: true,
      data: {
        reviewId: result.reviewId,
        helpful: result.helpful,
        helpfulCount: result.newHelpfulCount,
        notHelpfulCount: result.newNotHelpfulCount,
        previousVote: result.previousVote,
      },
      message: helpful ? "Marked as helpful" : "Marked as not helpful",
    })
  } catch (error) {
    console.error(`POST /api/reviews/${params.id}/helpful error:`, error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid vote data",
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
