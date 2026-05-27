"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Star,
  TrendingUp,
  MessageSquare,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Download,
  Eye,
  Flag,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useReviews } from "@/contexts/ReviewContext"
import { useAuth } from "@/contexts/AuthContext"
import type { Review } from "@/contexts/ReviewContext"
import Image from "next/image"

interface ReviewStats {
  totalReviews: number
  pendingReviews: number
  approvedReviews: number
  rejectedReviews: number
  averageRating: number
  verifiedPurchases: number
  flaggedReviews: number
  topRatedProducts: Array<{ productId: number; productName: string; rating: number; reviewCount: number }>
  recentActivity: Array<{ type: string; count: number; date: string }>
}

function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  color = "blue",
}: {
  title: string
  value: string | number
  icon: any
  trend?: "up" | "down"
  trendValue?: string
  color?: "blue" | "green" | "yellow" | "red" | "purple"
}) {
  const colorClasses = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    red: "bg-red-500",
    purple: "bg-purple-500",
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {trend && trendValue && (
              <div className={`flex items-center mt-1 text-sm ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
                <TrendingUp className={`w-4 h-4 mr-1 ${trend === "down" ? "rotate-180" : ""}`} />
                {trendValue}
              </div>
            )}
          </div>
          <div className={`p-3 rounded-full ${colorClasses[color]}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ReviewModerationCard({
  review,
  onModerate,
}: {
  review: Review
  onModerate: (reviewId: string, status: "approved" | "rejected", note?: string) => void
}) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [moderatorNote, setModeratorNote] = useState("")
  const [selectedAction, setSelectedAction] = useState<"approved" | "rejected" | null>(null)

  const handleModerate = () => {
    if (selectedAction) {
      onModerate(review.id, selectedAction, moderatorNote.trim() || undefined)
      setIsModalOpen(false)
      setModeratorNote("")
      setSelectedAction(null)
    }
  }

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={`w-4 h-4 ${star <= rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
      ))}
    </div>
  )

  return (
    <Card className="border-l-4 border-l-yellow-400">
      <CardContent className="p-6">
        <div className="space-y-4">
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
                  <StarRating rating={review.rating} />
                  <span className="text-sm text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <Badge variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-200">
              <Clock className="w-3 h-3 mr-1" />
              Pending
            </Badge>
          </div>

          {/* Content */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">{review.title}</h3>
            <p className="text-gray-700 leading-relaxed">{review.comment}</p>
          </div>

          {/* Customization */}
          {review.customization && (
            <div className="flex flex-wrap gap-2">
              {review.customization.color && <Badge variant="outline">Color: {review.customization.color}</Badge>}
              {review.customization.size && <Badge variant="outline">Size: {review.customization.size}</Badge>}
              {review.customization.pattern && <Badge variant="outline">Pattern: {review.customization.pattern}</Badge>}
            </div>
          )}

          {/* Images */}
          {review.images && review.images.length > 0 && (
            <div className="flex space-x-2 overflow-x-auto">
              {review.images.map((image, index) => (
                <Image
                  key={index}
                  src={image || "/placeholder.svg"}
                  alt={`Review image ${index + 1}`}
                  width={80}
                  height={80}
                  className="rounded-lg object-cover flex-shrink-0"
                />
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <ThumbsUp className="w-4 h-4" />
              <span>{review.helpful}</span>
              <ThumbsDown className="w-4 h-4 ml-2" />
              <span>{review.notHelpful}</span>
            </div>

            <div className="flex space-x-2">
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4 mr-1" />
                    Review
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Moderate Review</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Action</label>
                      <div className="flex space-x-2">
                        <Button
                          variant={selectedAction === "approved" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedAction("approved")}
                          className={selectedAction === "approved" ? "bg-green-600 hover:bg-green-700" : ""}
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          variant={selectedAction === "rejected" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedAction("rejected")}
                          className={selectedAction === "rejected" ? "bg-red-600 hover:bg-red-700" : ""}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-2 block">Moderator Note (Optional)</label>
                      <Textarea
                        placeholder="Add a note about this decision..."
                        value={moderatorNote}
                        onChange={(e) => setModeratorNote(e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                        Cancel
                      </Button>
                      <Button
                        onClick={handleModerate}
                        disabled={!selectedAction}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        Submit
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button
                size="sm"
                variant="outline"
                className="text-green-600 hover:text-green-700 hover:bg-green-50 bg-transparent"
                onClick={() => onModerate(review.id, "approved")}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                onClick={() => onModerate(review.id, "rejected")}
              >
                <XCircle className="w-4 h-4 mr-1" />
                Reject
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ReviewAnalytics({ stats }: { stats: ReviewStats }) {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Reviews"
          value={stats.totalReviews}
          icon={MessageSquare}
          trend="up"
          trendValue="+12% this month"
          color="blue"
        />
        <StatCard
          title="Average Rating"
          value={stats.averageRating.toFixed(1)}
          icon={Star}
          trend="up"
          trendValue="+0.2 this month"
          color="yellow"
        />
        <StatCard title="Pending Reviews" value={stats.pendingReviews} icon={Clock} color="purple" />
        <StatCard
          title="Verified Purchases"
          value={`${((stats.verifiedPurchases / stats.totalReviews) * 100).toFixed(0)}%`}
          icon={CheckCircle}
          trend="up"
          trendValue="+5% this month"
          color="green"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rating Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = Math.floor(Math.random() * 50) + 10
                const percentage = (count / stats.totalReviews) * 100

                return (
                  <div key={rating} className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1 w-12">
                      <span className="text-sm">{rating}</span>
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12">{count}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Rated Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Rated Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.topRatedProducts.map((product, index) => (
                <div key={product.productId} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">#{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.productName}</p>
                      <p className="text-sm text-gray-500">{product.reviewCount} reviews</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-medium">{product.rating.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-900">
                    {activity.count} {activity.type}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{activity.date}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [ratingFilter, setRatingFilter] = useState("all")
  const { reviews, getPendingReviews, moderateReview, productRatings } = useReviews()
  const { user } = useAuth()
  const router = useRouter()

  // Check admin access
  useEffect(() => {
    if (!user || user.userType !== "admin") {
      router.push("/admin/login")
    }
  }, [user, router])

  if (!user || user.userType !== "admin") {
    return null
  }

  const pendingReviews = getPendingReviews()

  // Calculate stats
  const stats: ReviewStats = {
    totalReviews: reviews.length,
    pendingReviews: pendingReviews.length,
    approvedReviews: reviews.filter((r) => r.status === "approved").length,
    rejectedReviews: reviews.filter((r) => r.status === "rejected").length,
    averageRating: productRatings.reduce((sum, p) => sum + p.averageRating, 0) / (productRatings.length || 1),
    verifiedPurchases: reviews.filter((r) => r.orderVerified).length,
    flaggedReviews: Math.floor(Math.random() * 5) + 1, // Mock data
    topRatedProducts: [
      { productId: 1, productName: "Handwoven Silk Kurta", rating: 4.8, reviewCount: 24 },
      { productId: 2, productName: "Silver Filigree Necklace", rating: 4.7, reviewCount: 18 },
      { productId: 3, productName: "Ceramic Tea Set", rating: 4.6, reviewCount: 15 },
      { productId: 4, productName: "Embroidered Wall Hanging", rating: 4.5, reviewCount: 12 },
    ],
    recentActivity: [
      { type: "new reviews submitted", count: 8, date: "Today" },
      { type: "reviews approved", count: 12, date: "Today" },
      { type: "reviews flagged", count: 2, date: "Yesterday" },
      { type: "products rated", count: 15, date: "Yesterday" },
    ],
  }

  // Filter reviews
  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.userName.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || review.status === statusFilter
    const matchesRating = ratingFilter === "all" || review.rating.toString() === ratingFilter

    return matchesSearch && matchesStatus && matchesRating
  })

  const handleModerate = async (reviewId: string, status: "approved" | "rejected", note?: string) => {
    await moderateReview(reviewId, status, note)
  }

  const exportData = () => {
    // Mock export functionality
    const data = {
      stats,
      reviews: filteredReviews,
      exportDate: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `craftsy-reviews-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Review Management</h1>
              <p className="text-sm text-gray-600">Monitor and moderate customer reviews</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={exportData}>
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </Button>
              <Button onClick={() => router.push("/admin/login")}>Back to Admin</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="moderation" className="relative">
              Moderation
              {pendingReviews.length > 0 && (
                <Badge className="ml-2 bg-red-500 text-white text-xs">{pendingReviews.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Reviews" value={stats.totalReviews} icon={MessageSquare} color="blue" />
              <StatCard title="Pending Moderation" value={stats.pendingReviews} icon={Clock} color="yellow" />
              <StatCard title="Flagged Reviews" value={stats.flaggedReviews} icon={Flag} color="red" />
              <StatCard title="Average Rating" value={stats.averageRating.toFixed(1)} icon={Star} color="green" />
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex-col bg-transparent"
                    onClick={() => document.querySelector('[data-state="active"][value="moderation"]')?.click()}
                  >
                    <Clock className="w-6 h-6 mb-2" />
                    Review Pending ({stats.pendingReviews})
                  </Button>
                  <Button variant="outline" className="h-20 flex-col bg-transparent">
                    <Flag className="w-6 h-6 mb-2" />
                    Check Flagged ({stats.flaggedReviews})
                  </Button>
                  <Button variant="outline" className="h-20 flex-col bg-transparent" onClick={exportData}>
                    <Download className="w-6 h-6 mb-2" />
                    Export Reports
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Moderation Tab */}
          <TabsContent value="moderation" className="space-y-6">
            {/* Filters */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search reviews..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={ratingFilter} onValueChange={setRatingFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filter by rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ratings</SelectItem>
                      <SelectItem value="5">5 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                      <SelectItem value="2">2 Stars</SelectItem>
                      <SelectItem value="1">1 Star</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Pending Reviews */}
            {pendingReviews.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Reviews ({pendingReviews.length})</h3>
                <div className="space-y-4">
                  {pendingReviews.map((review) => (
                    <ReviewModerationCard key={review.id} review={review} onModerate={handleModerate} />
                  ))}
                </div>
              </div>
            )}

            {/* All Reviews */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">All Reviews ({filteredReviews.length})</h3>
              <div className="space-y-4">
                {filteredReviews.length > 0 ? (
                  filteredReviews.map((review) => (
                    <Card
                      key={review.id}
                      className={`${
                        review.status === "pending"
                          ? "border-l-4 border-l-yellow-400"
                          : review.status === "approved"
                            ? "border-l-4 border-l-green-400"
                            : "border-l-4 border-l-red-400"
                      }`}
                    >
                      <CardContent className="p-6">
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
                              <h4 className="font-medium text-gray-900">{review.userName}</h4>
                              <p className="text-sm text-gray-600">{review.title}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <div className="flex items-center space-x-1">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                      key={star}
                                      className={`w-4 h-4 ${
                                        star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-gray-500">
                                  {new Date(review.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge
                            variant="outline"
                            className={
                              review.status === "pending"
                                ? "bg-yellow-50 text-yellow-800 border-yellow-200"
                                : review.status === "approved"
                                  ? "bg-green-50 text-green-800 border-green-200"
                                  : "bg-red-50 text-red-800 border-red-200"
                            }
                          >
                            {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-gray-700 mt-3 line-clamp-2">{review.comment}</p>
                        {review.moderatorNote && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">
                              <strong>Moderator Note:</strong> {review.moderatorNote}
                            </p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No reviews found matching your filters</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <ReviewAnalytics stats={stats} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
