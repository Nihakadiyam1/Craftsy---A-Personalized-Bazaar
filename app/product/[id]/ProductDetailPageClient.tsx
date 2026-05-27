"use client"

import { useState } from "react"
import Image from "next/image"
import { Star, Heart, Share2, Clock, Shield, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import ChatInterface from "@/components/ChatInterface"
import FilterableReviewSystem from "@/components/FilterableReviewSystem"

export default function ProductDetailPageClient({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState("")
  const [selectedSize, setSelectedSize] = useState("")
  const [selectedPattern, setSelectedPattern] = useState("")
  const [specialRequests, setSpecialRequests] = useState("")

  const product = {
    id: 1,
    name: "Custom Embroidered Kurta",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviews: 124,
    images: [
      "/images/products/product-1-1.jpg",
      "/images/products/product-1-2.jpg",
      "/images/products/product-1-3.jpg",
      "/images/products/product-1-4.jpg",
    ],
    artisan: {
      name: "Priya Sharma",
      location: "Jaipur, Rajasthan",
      rating: 4.9,
      experience: "15+ years",
      speciality: "Traditional Embroidery",
      avatar: "/images/artisans/priya-sharma.jpg",
      isOnline: true,
    },
    deliveryTime: "7-10 days",
    category: "clothing",
    material: "Pure Cotton",
    care: "Hand wash recommended",
    description:
      "Exquisite hand-embroidered kurta featuring traditional Rajasthani motifs. Each piece is carefully crafted with attention to detail, making it perfect for festivals, weddings, or special occasions.",
    features: [
      "Hand-embroidered traditional motifs",
      "Pure cotton fabric for comfort",
      "Customizable colors and patterns",
      "Available in all sizes",
      "Machine washable with care",
    ],
    customization: {
      colors: ["Red", "Blue", "Green", "Yellow", "Pink", "White"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      patterns: ["Floral", "Geometric", "Paisley", "Traditional"],
    },
  }

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square relative rounded-2xl overflow-hidden">
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-4 left-4">
              <Badge className="bg-terracotta-500 text-white">29% OFF</Badge>
            </div>
            <div className="absolute top-4 right-4 flex space-x-2">
              <Button size="sm" variant="secondary" className="w-10 h-10 rounded-full p-0" aria-label="Favorite">
                <Heart className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary" className="w-10 h-10 rounded-full p-0" aria-label="Share">
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {product.images.map((image, index) => (
              <div
                key={index}
                className="aspect-square relative rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name} view ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-indigo-900 mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-mustard-500 fill-current" />
                <span className="ml-1 font-semibold">{product.rating}</span>
                <span className="ml-1 text-gray-500">({product.reviews} reviews)</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Clock className="w-4 h-4 mr-1" />
                <span className="text-sm">{product.deliveryTime}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-3xl font-bold text-indigo-900">₹{product.price.toLocaleString()}</span>
              <span className="text-xl text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Save ₹{(product.originalPrice - product.price).toLocaleString()}
              </Badge>
            </div>
          </div>

          {/* Artisan Info */}
          <div className="bg-gradient-to-r from-terracotta-50 to-mustard-50 rounded-2xl p-4">
            <div className="flex items-center space-x-4">
              <Image
                src={product.artisan.avatar || "/placeholder.svg"}
                alt={`${product.artisan.name} avatar`}
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-indigo-900">{product.artisan.name}</h3>
                <p className="text-sm text-gray-600">{product.artisan.speciality}</p>
                <div className="flex items-center text-sm text-gray-500">
                  <Star className="w-4 h-4 text-mustard-500 fill-current mr-1" />
                  {product.artisan.rating} • {product.artisan.experience} • {product.artisan.location}
                </div>
              </div>
              <ChatInterface artisan={product.artisan} productId={product.id} />
            </div>
          </div>

          {/* Customization Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-blue-900">Customize Your Order</h3>

            <div>
              <Label className="text-sm font-medium mb-2 block">Select Color</Label>
              <div className="flex flex-wrap gap-2">
                {product.customization.colors.map((color) => (
                  <Button
                    key={color}
                    variant={selectedColor === color ? "default" : "outline"}
                    size="sm"
                    className={`border-2 ${
                      selectedColor === color
                        ? "bg-sky-500 text-white border-sky-500"
                        : "hover:border-sky-500 bg-transparent"
                    }`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Select Size</Label>
              <div className="flex flex-wrap gap-2">
                {product.customization.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    size="sm"
                    className={`w-12 h-12 border-2 ${
                      selectedSize === size
                        ? "bg-blue-500 text-white border-blue-500"
                        : "hover:border-blue-500 bg-transparent"
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">Pattern Style</Label>
              <div className="flex flex-wrap gap-2">
                {product.customization.patterns.map((pattern) => (
                  <Button
                    key={pattern}
                    variant={selectedPattern === pattern ? "default" : "outline"}
                    size="sm"
                    className={`border-2 ${
                      selectedPattern === pattern
                        ? "bg-indigo-500 text-white border-indigo-500"
                        : "hover:border-indigo-500 bg-transparent"
                    }`}
                    onClick={() => setSelectedPattern(pattern)}
                  >
                    {pattern}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="special-requests" className="text-sm font-medium mb-2 block">
                Special Requests (Optional)
              </Label>
              <Textarea
                id="special-requests"
                placeholder="Any specific customization requests or measurements..."
                className="resize-none border-sky-200 focus:border-blue-300 focus:ring-blue-200"
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
              />
            </div>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Label className="text-sm font-medium">Quantity:</Label>
              <div className="flex items-center border border-sky-300 rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  className="px-3 hover:bg-sky-50"
                  onClick={() => handleQuantityChange(quantity - 1)}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(Number.parseInt(e.target.value) || 1)}
                  className="w-16 text-center border-0 focus:ring-0"
                  min="1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="px-3 hover:bg-sky-50"
                  onClick={() => handleQuantityChange(quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
              >
                Add to Cart - ₹{(product.price * quantity).toLocaleString()}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
              >
                Buy Now
              </Button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center space-x-6 py-4 border-t border-gray-200">
            <div className="flex items-center text-sm text-gray-600">
              <Shield className="w-4 h-4 mr-2 text-green-600" />
              Quality Guaranteed
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2 text-blue-600" />
              Fast Delivery
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
            <TabsTrigger value="artisan">About Artisan</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none">
              <p className="text-gray-700 mb-4">{product.description}</p>
              <h4 className="font-semibold text-indigo-900 mb-2">Features:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div>
                  <h5 className="font-medium text-gray-900">Material</h5>
                  <p className="text-gray-600">{product.material}</p>
                </div>
                <div>
                  <h5 className="font-medium text-gray-900">Care Instructions</h5>
                  <p className="text-gray-600">{product.care}</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <FilterableReviewSystem productId={product.id} productName={product.name} />
          </TabsContent>

          <TabsContent value="shipping" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Shipping Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Delivery Time</h4>
                  <p className="text-gray-600">7-10 business days for custom orders</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Shipping Cost</h4>
                  <p className="text-gray-600">Free shipping on orders above ₹2000</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="artisan" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">About the Artisan</h3>
              <p className="text-gray-700">
                Priya Sharma is a master craftsperson from Jaipur with over 15 years of experience in traditional
                embroidery. She specializes in Rajasthani motifs and has been preserving the art of hand embroidery
                through her beautiful creations.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
