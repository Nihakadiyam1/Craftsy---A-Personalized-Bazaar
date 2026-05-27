"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Star, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useReviews } from "@/contexts/ReviewContext"

const products = [
  {
    id: 1,
    name: "Custom Embroidered Kurta",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviews: 124,
    image: "/images/products/product-1.jpg",
    artisan: "Priya Sharma",
    deliveryTime: "7-10 days",
    category: "clothing",
    isCustomizable: true,
    discount: 29,
  },
  {
    id: 2,
    name: "Handcrafted Silver Necklace",
    price: 4999,
    rating: 4.9,
    reviews: 89,
    image: "/images/products/product-2.jpg",
    artisan: "Rajesh Kumar",
    deliveryTime: "10-14 days",
    category: "ornaments",
    isCustomizable: true,
  },
  {
    id: 3,
    name: "Personalized Wedding Favors",
    price: 199,
    rating: 4.7,
    reviews: 256,
    image: "/images/products/product-3.jpg",
    artisan: "Meera Devi",
    deliveryTime: "5-7 days",
    category: "gifts",
    isCustomizable: true,
    minOrder: 50,
  },
  {
    id: 4,
    name: "Block Print Saree",
    price: 3299,
    originalPrice: 4299,
    rating: 4.6,
    reviews: 78,
    image: "/images/products/product-4.jpg",
    artisan: "Arjun Patel",
    deliveryTime: "12-15 days",
    category: "clothing",
    isCustomizable: true,
    discount: 23,
  },
  {
    id: 5,
    name: "Wooden Jewelry Box",
    price: 1899,
    rating: 4.5,
    reviews: 45,
    image: "/images/products/product-5.jpg",
    artisan: "Vikram Singh",
    deliveryTime: "8-12 days",
    category: "gifts",
    isCustomizable: true,
  },
  {
    id: 6,
    name: "Traditional Jhumka Earrings",
    price: 1599,
    rating: 4.8,
    reviews: 167,
    image: "/images/products/product-6.jpg",
    artisan: "Sunita Devi",
    deliveryTime: "6-9 days",
    category: "ornaments",
    isCustomizable: true,
  },
]

export default function ProductGrid() {
  const [sortBy, setSortBy] = useState("popularity")
  const [favorites, setFavorites] = useState<number[]>([])
  const { getProductRating } = useReviews()

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <div>
      {/* Sort and Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <p className="text-gray-600">Showing {products.length} products</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">Sort by:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
              <SelectItem value="delivery">Delivery Time</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden group border-2 border-transparent hover:border-gradient-to-r hover:from-rose-200 hover:to-purple-200 transform hover:-translate-y-1"
          >
            <div className="relative aspect-square">
              <Link href={`/product/${product.id}`}>
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Discount Badge */}
              {"discount" in product && (product as any).discount && (
                <div className="absolute top-3 left-3 bg-gradient-to-r from-rose-500 to-coral-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                  {(product as any).discount}% OFF
                </div>
              )}

              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
                aria-pressed={favorites.includes(product.id)}
                aria-label={favorites.includes(product.id) ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart
                  className={`w-4 h-4 ${
                    favorites.includes(product.id) ? "text-red-500 fill-current" : "text-gray-600"
                  }`}
                />
              </button>

              {/* Customizable Badge */}
              {product.isCustomizable && (
                <div className="absolute bottom-3 left-3 bg-gradient-to-r from-emerald-500 to-purple-500 text-white text-xs font-medium px-2 py-1 rounded-full shadow-lg">
                  Customizable
                </div>
              )}
            </div>

            <div className="p-4">
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold text-indigo-900 mb-2 hover:text-terracotta-600 transition-colors duration-200">
                  {product.name}
                </h3>
              </Link>

              <p className="text-sm text-gray-600 mb-2">by {product.artisan}</p>

              {(() => {
                const productRating = getProductRating(product.id)
                return (
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-mustard-500 fill-current" />
                      <span className="ml-1 text-sm font-medium">
                        {productRating ? productRating.averageRating.toFixed(1) : product.rating}
                      </span>
                      <span className="ml-1 text-xs text-gray-500">
                        ({productRating ? productRating.totalReviews : product.reviews})
                      </span>
                    </div>
                  </div>
                )
              })()}

              <div className="flex items-center text-sm text-gray-600 mb-3">
                <Clock className="w-4 h-4 mr-1" />
                {product.deliveryTime}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-indigo-900">₹{product.price.toLocaleString()}</span>
                  {"originalPrice" in product && (product as any).originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      ₹{(product as any).originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
                {"minOrder" in product && (product as any).minOrder && (
                  <span className="text-xs text-terracotta-600 font-medium">Min: {(product as any).minOrder}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <Button
          variant="outline"
          size="lg"
          className="border-terracotta-600 text-terracotta-600 hover:bg-terracotta-600 hover:text-white bg-transparent"
        >
          Load More Products
        </Button>
      </div>
    </div>
  )
}
