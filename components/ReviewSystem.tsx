"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, ThumbsUp, ThumbsDown, Flag, Edit, Trash2, Camera, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useReviews } from "@/contexts/ReviewContext"
import { useAuth } from "@/contexts/AuthContext"
import type { Review } from "@/contexts/ReviewContext"

interface ReviewSystemProps {
  productId: number
  productName: string
}

interface AddReviewProps {
  productId: number
  productName: string
  onReviewAdded?: () => void
}

function StarRating({
  rating,
  size = "sm",
  interactive = false,
  onRatingChange,
}: {
  rating: number
  size?: "sm" | "md" | "lg"
  interactive?: boolean
  onRatingChange?: (rating: number) => void
}) {
  const [hoverRating, setHoverRating] = useState(0)

  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  }

  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${sizeClasses[size]} ${
            star <= (interactive ? hoverRating || rating : rating) ? "text-yellow-400 fill-current" : "text-gray-300"
          } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
          onClick={() => interactive && onRatingChange?.(star)}
          onMouseEnter={() => interactive && setHoverRating(star)}
          onMouseLeave={() => interactive && setHoverRating(0)}
        />
      ))}
    </div>
  )
}

function AddReview({ productId, productName, onReviewAdded }: AddReviewProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [title, setTitle] = useState("")
  const [comment, setComment] = useState("")
  const [images, setImages] = useState<string[]>([])
  const [customization, setCustomization] = useState({
    color: "",
    size: "",
    pattern: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { addReview } = useReviews()
  const { user } = useAuth()

  const handleSubmit = async () => {
    if (!rating || !title.trim() || !comment.trim()) {
      return
    }

    setIsSubmitting(true)
    try {
      const result = await addReview({
        productId,
        userName: user?.name || "",
        userAvatar: user?.avatar,
        rating,
        title: title.trim(),
        comment: comment.trim(),
        images: images.length > 0 ? images : undefined,
        verified: user?.userType === "customer",
        orderVerified: true, // In real app, check if user actually purchased
        customization: Object.values(customization).some((v) => v) ? customization : undefined,
      })

      if (result.success) {
        setIsOpen(false)
        setRating(0)
        setTitle("")
        setComment("")
        setImages([])
        setCustomization({ color: "", size: "", pattern: "" })
        onReviewAdded?.()
      }
    } catch (error) {
      console.error("Failed to submit review:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const addImage = () => {
    // In a real app, this would open file picker
    const mockImageUrl = `/placeholder.svg?height=200&width=200&text=Review+Image+${images.length + 1}`
    setImages((prev) => [...prev, mockImageUrl])
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  if (!user) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg">
        <p className="text-gray-600 mb-4">Sign in to write a review</p>
        <Button variant="outline">Sign In</Button>
      </div>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700">
          Write a Review
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Write a Review for {productName}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Rating */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Overall Rating *</Label>
            <StarRating rating={rating} size="lg" interactive onRatingChange={setRating} />
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="review-title" className="text-sm font-medium mb-2 block">
              Review Title *
            </Label>
            <Input
              id="review-title"
              placeholder="Summarize your experience"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
            />
            <p className="text-xs text-gray-500 mt-1">{title.length}/100 characters</p>
          </div>

          {/* Comment */}
          <div>
            <Label htmlFor="review-comment" className="text-sm font-medium mb-2 block">
              Your Review *
            </Label>
            <Textarea
              id="review-comment"
              placeholder="Share your experience with this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              maxLength={1000}
            />
            <p className="text-xs text-gray-500 mt-1">{comment.length}/1000 characters</p>
          </div>

          {/* Customization Details */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Customization Details (Optional)</Label>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="text-xs text-gray-600">Color</Label>
                <Input
                  placeholder="e.g., Red"
                  value={customization.color}
                  onChange={(e) => setCustomization((prev) => ({ ...prev, color: e.target.value }))}
                />
              </div>
              <div>
                <Label className="text-xs text-gray-600">Size</Label>
                <Input
                  placeholder="e.g., M"
                  value={customization.size}
                  onChange={(e) => setCustomization((prev) => ({ ...prev, size: e.target.value }))}
                />
              </div>
              <div>
                <Label className="text-xs text-gray-600">Pattern</Label>
                <Input
                  placeholder="e.g., Floral"
                  value={customization.pattern}
                  onChange={(e) => setCustomization((prev) => ({ ...prev, pattern: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Add Photos (Optional)</Label>
            <div className="flex flex-wrap gap-4">
              {images.map((image, index) => (
                <div key={index} className="relative">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Review image ${index + 1}`}
                    width={100}
                    height={100}
                    className="rounded-lg object-cover"
                  />
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
                    onClick={() => removeImage(index)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
              {images.length < 5 && (
                <Button variant="outline" className="w-24 h-24 border-dashed bg-transparent" onClick={addImage}>
                  <Camera className="w-6 h-6" />
                </Button>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">Add up to 5 photos</p>
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!rating || !title.trim() || !comment.trim() || isSubmitting}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ReviewCard({ review }: { review: Review }) {
  const [showFullComment, setShowFullComment] = useState(false)
  const { markHelpful, deleteReview, reportReview } = useReviews()
  const { user } = useAuth()

  const isOwnReview = user?.id === review.userId
  const truncatedComment = review.comment.length > 200 ? review.comment.substring(0, 200) + "..." : review.comment

  const handleReport = async () => {
    const result = await reportReview(review.id, "Inappropriate content")
    if (result.success) {
      // Show success message
    }
  }

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this review?")) {
      await deleteReview(review.id)
    }
  }

  return (
    <div className="border border-gray-200 rounded-lg p-6 space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <Image
            src={review.userAvatar || "/placeholder.svg?height=40&width=40"}
            alt={review.userName}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-medium text-gray-900">{review.userName}</h4>
              {review.verified && (
                <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                  Verified
                </Badge>
              )}
              {review.orderVerified && (
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                  Verified Purchase
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-2 mt-1">
              <StarRating rating={review.rating} size="sm" />
              <span className="text-sm text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isOwnReview && (
            <>
              <Button size="sm" variant="ghost" className="p-2">
                <Edit className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="p-2" onClick={handleDelete}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </>
          )}
          {!isOwnReview && (
            <Button size="sm" variant="ghost" className="p-2" onClick={handleReport}>
              <Flag className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-gray-900">{review.title}</h3>

      {/* Customization Info */}
      {review.customization && (
        <div className="flex flex-wrap gap-2">
          {review.customization.color && <Badge variant="outline">Color: {review.customization.color}</Badge>}
          {review.customization.size && <Badge variant="outline">Size: {review.customization.size}</Badge>}
          {review.customization.pattern && <Badge variant="outline">Pattern: {review.customization.pattern}</Badge>}
        </div>
      )}

      {/* Comment */}
      <div>
        <p className="text-gray-700 leading-relaxed">{showFullComment ? review.comment : truncatedComment}</p>
        {review.comment.length > 200 && (
          <Button
            variant="link"
            className="p-0 h-auto text-blue-600"
            onClick={() => setShowFullComment(!showFullComment)}
          >
            {showFullComment ? "Show less" : "Read more"}
          </Button>
        )}
      </div>

      {/* Images */}
      {review.images && review.images.length > 0 && (
        <div className="flex space-x-2 overflow-x-auto">
          {review.images.map((image, index) => (
            <Image
              key={index}
              src={image || "/placeholder.svg"}
              alt={`Review image ${index + 1}`}
              width={100}
              height={100}
              className="rounded-lg object-cover flex-shrink-0"
            />
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-green-600"
            onClick={() => markHelpful(review.id, true)}
          >
            <ThumbsUp className="w-4 h-4 mr-1" />
            Helpful ({review.helpful})
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-red-600"
            onClick={() => markHelpful(review.id, false)}
          >
            <ThumbsDown className="w-4 h-4 mr-1" />
            Not Helpful ({review.notHelpful})
          </Button>
        </div>

        {review.updatedAt && (
          <span className="text-xs text-gray-500">Updated {new Date(review.updatedAt).toLocaleDateString()}</span>
        )}
      </div>
    </div>
  )
}

function RatingSummary({ productId }: { productId: number }) {
  const { getProductRating } = useReviews()
  const rating = getProductRating(productId)

  if (!rating) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No reviews yet</p>
      </div>
    )
  }

  const { averageRating, totalReviews, ratingDistribution, verifiedPurchases } = rating

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Overall Rating */}
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-2">{averageRating.toFixed(1)}</div>
          <StarRating rating={Math.round(averageRating)} size="lg" />
          <p className="text-sm text-gray-600 mt-2">
            Based on {totalReviews} review{totalReviews !== 1 ? "s" : ""}
          </p>
          <p className="text-xs text-gray-500">
            {verifiedPurchases} verified purchase{verifiedPurchases !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = ratingDistribution[stars as keyof typeof ratingDistribution]
            const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0

            return (
              <div key={stars} className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 w-12">
                  <span className="text-sm">{stars}</span>
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-8">{count}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function ReviewSystem({ productId, productName }: ReviewSystemProps) {
  const [sortBy, setSortBy] = useState("newest")
  const { getProductReviews, getUserReview } = useReviews()
  const { user } = useAuth()

  const reviews = getProductReviews(productId)
  const userReview = user ? getUserReview(productId, user.id) : null

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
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
      default:
        return 0
    }
  })

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <RatingSummary productId={productId} />

      {/* Add Review */}
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-gray-900">Customer Reviews</h3>
        {!userReview && <AddReview productId={productId} productName={productName} />}
      </div>

      {/* User's Review */}
      {userReview && (
        <div>
          <h4 className="font-medium text-gray-900 mb-4">Your Review</h4>
          <ReviewCard review={userReview} />
        </div>
      )}

      {/* Sort Options */}
      {reviews.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Showing {sortedReviews.length} review{sortedReviews.length !== 1 ? "s" : ""}
          </p>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="highest">Highest Rating</SelectItem>
              <SelectItem value="lowest">Lowest Rating</SelectItem>
              <SelectItem value="helpful">Most Helpful</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {sortedReviews.length > 0 ? (
          sortedReviews.map((review) => <ReviewCard key={review.id} review={review} />)
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No reviews yet</p>
            <AddReview productId={productId} productName={productName} />
          </div>
        )}
      </div>
    </div>
  )
}
