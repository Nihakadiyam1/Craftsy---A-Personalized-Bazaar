"use client"

import Image from "next/image"
import { useState } from "react"
import { Star, MapPin, Award, MessageCircle, Heart, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductCard } from "@/components/ProductCard"

interface ArtisanProfilePageProps {
  params: {
    id: string
  }
}

// Mock artisan data - replace with API call
const mockArtisanData = {
  id: "1",
  name: "Priya Sharma",
  specialization: "Block Printing & Embroidery",
  location: "Jaipur, Rajasthan",
  image: "/images/artisans/priya-sharma.jpg",
  coverImage: "/images/hero/craftsy-hero.jpg",
  bio: "With 12 years of experience in traditional block printing and embroidery, I create unique textiles that celebrate Rajasthani heritage. Every piece tells a story of culture and craftsmanship.",
  yearsOfExperience: 12,
  totalOrders: 385,
  rating: 4.9,
  reviewCount: 127,
  joinedDate: "2019",
  specialties: ["Block Printing", "Hand Embroidery", "Sustainable Fabrics", "Custom Designs"],
  certifications: ["Master Craftsperson - SIIDC", "Eco-Friendly Producer"],
  responseTime: "2-4 hours",
  totalProducts: 24,
  avgProductRating: 4.8,
  repeatCustomerRate: 68,
  onTimeDeliveryRate: 96,
}

const mockProducts = [
  {
    _id: "1",
    name: "Hand-Block Printed Saree",
    price: 3500,
    originalPrice: 4500,
    images: [{ url: "/images/products/product-1.jpg" }],
    rating: 4.9,
    reviewCount: 42,
    stock: 5,
  },
  {
    _id: "2",
    name: "Embroidered Kurta",
    price: 2800,
    originalPrice: 3500,
    images: [{ url: "/images/products/product-2.jpg" }],
    rating: 4.8,
    reviewCount: 35,
    stock: 8,
  },
  {
    _id: "3",
    name: "Printed Dupatta",
    price: 1200,
    originalPrice: 1500,
    images: [{ url: "/images/products/product-3.jpg" }],
    rating: 4.7,
    reviewCount: 28,
    stock: 12,
  },
  {
    _id: "4",
    name: "Custom Wall Hanging",
    price: 2500,
    originalPrice: 3200,
    images: [{ url: "/images/products/product-4.jpg" }],
    rating: 4.9,
    reviewCount: 22,
    stock: 6,
  },
]

const mockReviews = [
  {
    id: "1",
    author: "Anjali Kumar",
    rating: 5,
    title: "Absolutely Beautiful!",
    text: "The quality of embroidery is exceptional. The colors are vibrant and the craftsmanship is evident in every stitch. Highly recommend!",
    productName: "Embroidered Kurta",
    date: "2024-10-10",
    avatar: "/images/avatars/default-avatar.jpg",
  },
  {
    id: "2",
    author: "Rahul Patel",
    rating: 5,
    title: "Perfect Custom Design",
    text: "Priya understood my vision perfectly and created exactly what I wanted. Fast delivery and great communication throughout.",
    productName: "Custom Wall Hanging",
    date: "2024-10-05",
    avatar: "/images/avatars/default-avatar.jpg",
  },
  {
    id: "3",
    author: "Meera Singh",
    rating: 4,
    title: "Great Value",
    text: "Lovely saree with authentic block printing. Very comfortable to wear. Slightly longer delivery than expected but worth the wait.",
    productName: "Hand-Block Printed Saree",
    date: "2024-09-28",
    avatar: "/images/avatars/default-avatar.jpg",
  },
]

export default function ArtisanProfilePage({ params }: ArtisanProfilePageProps) {
  const [isFollowing, setIsFollowing] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const artisan = mockArtisanData

  return (
    <div className="min-h-screen bg-white">
      {/* Cover Section */}
      <div className="relative h-64 sm:h-80 bg-gradient-to-r from-blue-500 to-indigo-600 overflow-hidden">
        <Image src={artisan.coverImage || "/placeholder.svg"} alt="Cover" fill className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-indigo-600/80" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row gap-6 -mt-20 relative z-10 mb-8">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <Image
              src={artisan.image || "/placeholder.svg"}
              alt={artisan.name}
              width={160}
              height={160}
              className="w-40 h-40 rounded-2xl border-4 border-white shadow-lg object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex-1 pt-4">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-2">{artisan.name}</h1>
                <p className="text-lg text-blue-700 font-semibold mb-2">{artisan.specialization}</p>
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{artisan.location}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(artisan.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                        />
                      ))}
                    <span className="ml-2 font-semibold text-blue-900">{artisan.rating}</span>
                  </div>
                  <span className="text-sm text-gray-600">({artisan.reviewCount} reviews)</span>
                  <Badge variant="outline" className="text-green-700 border-green-300">
                    Verified Seller
                  </Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
                  onClick={() => setIsFollowing(!isFollowing)}
                >
                  {isFollowing ? "Following" : "Follow"}
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto"
                  onClick={() => setIsFavorite(!isFollowing)}
                >
                  <Heart className={`w-4 h-4 mr-2 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Orders", value: artisan.totalOrders.toLocaleString() },
            { label: "Response Time", value: artisan.responseTime },
            { label: "On-Time Delivery", value: `${artisan.onTimeDeliveryRate}%` },
            { label: "Repeat Customers", value: `${artisan.repeatCustomerRate}%` },
          ].map((stat, index) => (
            <Card key={index} className="border-blue-200">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-900">{stat.value}</div>
                <p className="text-xs text-gray-600 mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="about" className="mb-12">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100 mb-8">
            <TabsTrigger value="about" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              About
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Products ({artisan.totalProducts})
            </TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              Reviews ({artisan.reviewCount})
            </TabsTrigger>
          </TabsList>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-8">
            {/* Bio */}
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">About the Artisan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-700 leading-relaxed">{artisan.bio}</p>

                <div className="grid sm:grid-cols-2 gap-8">
                  {/* Specialties */}
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-3">Specializations</h3>
                    <div className="flex flex-wrap gap-2">
                      {artisan.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-900">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-3">Certifications</h3>
                    <div className="space-y-2">
                      {artisan.certifications.map((cert, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-700">
                          <Award className="w-4 h-4 text-yellow-500" />
                          <span>{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600">Experience</p>
                    <p className="text-lg font-semibold text-blue-900">{artisan.yearsOfExperience} Years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Member Since</p>
                    <p className="text-lg font-semibold text-blue-900">{artisan.joinedDate}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Load More */}
            <div className="text-center pt-8">
              <Button variant="outline" size="lg" className="text-blue-600 border-blue-300 bg-transparent">
                Load More Products
              </Button>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            {mockReviews.map((review) => (
              <Card key={review.id} className="border-blue-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <Image
                      src={review.avatar || "/placeholder.svg"}
                      alt={review.author}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-blue-900">{review.author}</h4>
                        <div className="flex gap-1">
                          {Array(review.rating)
                            .fill(0)
                            .map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                    </div>
                  </div>

                  <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>
                  <p className="text-gray-700 mb-3">{review.text}</p>
                  <Badge variant="outline" className="text-xs">
                    {review.productName}
                  </Badge>
                </CardContent>
              </Card>
            ))}

            {/* Load More Reviews */}
            <div className="text-center pt-6">
              <Button variant="outline" size="lg" className="text-blue-600 border-blue-300 bg-transparent">
                Load More Reviews
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Contact Card */}
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 mb-12">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold text-blue-900 mb-6">Get in Touch</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-semibold text-blue-900">priya@craftsy.in</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Chat on Craftsy</p>
                  <p className="font-semibold text-blue-900">Response in 2-4 hours</p>
                </div>
              </div>
            </div>
            <Button size="lg" className="w-full mt-6 bg-blue-600 hover:bg-blue-700">
              Start a Custom Order
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
