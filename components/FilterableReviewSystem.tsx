"use client"

import { useState, useMemo } from "react"
import { Star, Filter, X, Search, ImageIcon, Settings, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useReviews, type ReviewFilters } from "@/contexts/ReviewContext"
import ReviewSystem from "@/components/ReviewSystem"

interface FilterableReviewSystemProps {
  productId: number
  productName: string
}

export default function FilterableReviewSystem({ productId, productName }: FilterableReviewSystemProps) {
  const { getProductReviews, getFilterStats, filterReviews } = useReviews()
  const [filters, setFilters] = useState<ReviewFilters>({
    keyword: "",
    rating: [],
    verificationStatus: "all",
    sortBy: "newest",
    hasImages: undefined,
    hasCustomization: undefined,
  })
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  // Get filter statistics
  const filterStats = getFilterStats(productId)

  // Get all reviews for the product
  const allReviews = getProductReviews(productId)

  // Apply filters to get filtered reviews
  const filteredReviews = useMemo(() => {
    return filterReviews(allReviews, filters)
  }, [allReviews, filters, filterReviews])

  // Count active filters
  const activeFilterCount = useMemo(() => {
    let count = 0
    if (filters.keyword && filters.keyword.trim()) count++
    if (filters.rating && filters.rating.length > 0) count++
    if (filters.verificationStatus && filters.verificationStatus !== "all") count++
    if (filters.hasImages !== undefined) count++
    if (filters.hasCustomization !== undefined) count++
    return count
  }, [filters])

  const updateFilter = (key: keyof ReviewFilters, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const toggleRating = (rating: number) => {
    setFilters((prev) => ({
      ...prev,
      rating: prev.rating?.includes(rating)
        ? prev.rating.filter((r) => r !== rating)
        : [...(prev.rating || []), rating],
    }))
  }

  const clearAllFilters = () => {
    setFilters({
      keyword: "",
      rating: [],
      verificationStatus: "all",
      sortBy: "newest",
      hasImages: undefined,
      hasCustomization: undefined,
    })
  }

  const clearFilter = (filterType: string) => {
    switch (filterType) {
      case "keyword":
        updateFilter("keyword", "")
        break
      case "rating":
        updateFilter("rating", [])
        break
      case "verification":
        updateFilter("verificationStatus", "all")
        break
      case "images":
        updateFilter("hasImages", undefined)
        break
      case "customization":
        updateFilter("hasCustomization", undefined)
        break
    }
  }

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-semibold text-indigo-900">Customer Reviews ({filteredReviews.length})</h3>
          {activeFilterCount > 0 && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""} active
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Collapsible open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <Filter className="w-4 h-4" />
                Filters
                {isFilterOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </Button>
            </CollapsibleTrigger>
          </Collapsible>

          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-red-600 hover:text-red-700">
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Active Filter Badges */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.keyword && filters.keyword.trim() && (
            <Badge variant="secondary" className="gap-1">
              Search: "{filters.keyword}"
              <button onClick={() => clearFilter("keyword")} className="ml-1 hover:bg-gray-300 rounded-full p-0.5">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {filters.rating && filters.rating.length > 0 && (
            <Badge variant="secondary" className="gap-1">
              Rating: {filters.rating.join(", ")} ⭐
              <button onClick={() => clearFilter("rating")} className="ml-1 hover:bg-gray-300 rounded-full p-0.5">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {filters.verificationStatus && filters.verificationStatus !== "all" && (
            <Badge variant="secondary" className="gap-1">
              {filters.verificationStatus === "verified" && "Verified Users"}
              {filters.verificationStatus === "unverified" && "Unverified Users"}
              {filters.verificationStatus === "purchaseVerified" && "Verified Purchases"}
              <button onClick={() => clearFilter("verification")} className="ml-1 hover:bg-gray-300 rounded-full p-0.5">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {filters.hasImages !== undefined && (
            <Badge variant="secondary" className="gap-1">
              {filters.hasImages ? "With Photos" : "Without Photos"}
              <button onClick={() => clearFilter("images")} className="ml-1 hover:bg-gray-300 rounded-full p-0.5">
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}

          {filters.hasCustomization !== undefined && (
            <Badge variant="secondary" className="gap-1">
              {filters.hasCustomization ? "With Customization" : "Without Customization"}
              <button
                onClick={() => clearFilter("customization")}
                className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}

      {/* Filter Panel */}
      <Collapsible open={isFilterOpen} onOpenChange={setIsFilterOpen}>
        <CollapsibleContent>
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter Reviews
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Search Reviews</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search in reviews, names, customization..."
                    value={filters.keyword || ""}
                    onChange={(e) => updateFilter("keyword", e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <Separator />

              {/* Rating Filter */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Filter by Rating</Label>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id={`rating-${rating}`}
                          checked={filters.rating?.includes(rating) || false}
                          onCheckedChange={() => toggleRating(rating)}
                        />
                        <label htmlFor={`rating-${rating}`} className="flex items-center gap-1 text-sm cursor-pointer">
                          {rating}
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        </label>
                      </div>
                      <span className="text-xs text-gray-500">({filterStats.ratingCounts[rating] || 0})</span>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Verification Status */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Verification Status</Label>
                <Select
                  value={filters.verificationStatus || "all"}
                  onValueChange={(value) => updateFilter("verificationStatus", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Reviews ({filterStats.totalReviews})</SelectItem>
                    <SelectItem value="purchaseVerified">
                      Verified Purchases ({filterStats.purchaseVerifiedReviews})
                    </SelectItem>
                    <SelectItem value="verified">Verified Users ({filterStats.verifiedReviews})</SelectItem>
                    <SelectItem value="unverified">
                      Unverified ({filterStats.totalReviews - filterStats.verifiedReviews})
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Content Filters */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Content Type</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="has-images"
                        checked={filters.hasImages === true}
                        onCheckedChange={(checked) => updateFilter("hasImages", checked ? true : undefined)}
                      />
                      <label htmlFor="has-images" className="flex items-center gap-1 text-sm cursor-pointer">
                        <ImageIcon className="w-4 h-4" />
                        With Photos
                      </label>
                    </div>
                    <span className="text-xs text-gray-500">({filterStats.reviewsWithImages})</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="has-customization"
                        checked={filters.hasCustomization === true}
                        onCheckedChange={(checked) => updateFilter("hasCustomization", checked ? true : undefined)}
                      />
                      <label htmlFor="has-customization" className="flex items-center gap-1 text-sm cursor-pointer">
                        <Settings className="w-4 h-4" />
                        With Customization
                      </label>
                    </div>
                    <span className="text-xs text-gray-500">({filterStats.reviewsWithCustomization})</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Sort Options */}
              <div className="space-y-3">
                <Label className="text-sm font-medium">Sort By</Label>
                <Select value={filters.sortBy || "newest"} onValueChange={(value) => updateFilter("sortBy", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="highest">Highest Rating</SelectItem>
                    <SelectItem value="lowest">Lowest Rating</SelectItem>
                    <SelectItem value="helpful">Most Helpful</SelectItem>
                    <SelectItem value="verified">Verified First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </CollapsibleContent>
      </Collapsible>

      {/* Results Summary */}
      {filteredReviews.length !== allReviews.length && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            Showing {filteredReviews.length} of {allReviews.length} reviews
            {activeFilterCount > 0 && (
              <span className="ml-2">
                •{" "}
                <button onClick={clearAllFilters} className="underline hover:no-underline">
                  Clear filters to see all reviews
                </button>
              </span>
            )}
          </p>
        </div>
      )}

      {/* Reviews Display */}
      <ReviewSystem productId={productId} productName={productName} customReviews={filteredReviews} />
    </div>
  )
}
