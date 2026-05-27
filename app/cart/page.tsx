"use client"

import { useState } from "react"
import { Minus, Plus, Trash2, Heart, Edit3, ShoppingBag, Filter, Grid, List, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ScrollArea } from "@/components/ui/scroll-area"

interface CartItem {
  id: string
  name: string
  artisan: string
  price: number
  originalPrice?: number
  quantity: number
  image: string
  customization: string
  deliveryTime: string
  rating: number
  category: string
  material: string
  inStock: boolean
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Custom Embroidered Kurta",
      artisan: "Riya Sharma",
      price: 2499,
      originalPrice: 2999,
      quantity: 1,
      image: "/placeholder.svg?height=300&width=300",
      customization: "Navy blue with gold thread work",
      deliveryTime: "7-10 days",
      rating: 4.8,
      category: "Clothing",
      material: "Cotton",
      inStock: true,
    },
    {
      id: "2",
      name: "Handcrafted Silver Bracelet",
      artisan: "Arjun Patel",
      price: 1899,
      quantity: 2,
      image: "/placeholder.svg?height=300&width=300",
      customization: "Engraved with initials 'AP'",
      deliveryTime: "5-7 days",
      rating: 4.9,
      category: "Ornaments",
      material: "Silver",
      inStock: true,
    },
    {
      id: "3",
      name: "Wooden Photo Frame",
      artisan: "Kiran Das",
      price: 899,
      originalPrice: 1199,
      quantity: 1,
      image: "/placeholder.svg?height=300&width=300",
      customization: "Carved with family name",
      deliveryTime: "12-15 days",
      rating: 4.6,
      category: "Gifts",
      material: "Wood",
      inStock: false,
    },
  ])

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("name")
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [deliveryFilter, setDeliveryFilter] = useState<string[]>([])
  const [ratingFilter, setRatingFilter] = useState(3.0)
  const [showFilters, setShowFilters] = useState(false)

  const categories = ["Clothing", "Ornaments", "Gifts"]
  const materials = ["Cotton", "Silk", "Silver", "Wood", "Leather"]
  const deliveryOptions = ["Fast (≤7 days)", "Medium (8-14 days)", "Slow (>14 days)"]

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter((item) => item.id !== id))
    } else {
      setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  const moveToWishlist = (id: string) => {
    // Implementation for moving to wishlist
    removeItem(id)
  }

  const getDeliveryCategory = (deliveryTime: string) => {
    const days = Number.parseInt(deliveryTime.split("-")[1] || deliveryTime.split("-")[0])
    if (days <= 7) return "Fast (≤7 days)"
    if (days <= 14) return "Medium (8-14 days)"
    return "Slow (>14 days)"
  }

  const filteredItems = cartItems
    .filter((item) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) return false
      if (selectedMaterials.length > 0 && !selectedMaterials.includes(item.material)) return false
      if (item.price < priceRange[0] || item.price > priceRange[1]) return false
      if (item.rating < ratingFilter) return false
      if (deliveryFilter.length > 0 && !deliveryFilter.includes(getDeliveryCategory(item.deliveryTime))) return false
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "delivery":
          return Number.parseInt(a.deliveryTime.split("-")[0]) - Number.parseInt(b.deliveryTime.split("-")[0])
        default:
          return a.name.localeCompare(b.name)
      }
    })

  const subtotal = filteredItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.18
  const total = subtotal + tax

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium text-blue-900 mb-3">Sort By</h3>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="border-sky-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Rating</SelectItem>
            <SelectItem value="delivery">Delivery Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="font-medium text-blue-900 mb-3">Price Range</h3>
        <div className="px-2">
          <Slider value={priceRange} onValueChange={setPriceRange} max={10000} step={100} className="mb-2" />
          <div className="flex justify-between text-sm text-sky-600">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-medium text-blue-900 mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedCategories([...selectedCategories, category])
                  } else {
                    setSelectedCategories(selectedCategories.filter((c) => c !== category))
                  }
                }}
              />
              <label htmlFor={category} className="text-sm text-blue-700">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-blue-900 mb-3">Materials</h3>
        <div className="space-y-2">
          {materials.map((material) => (
            <div key={material} className="flex items-center space-x-2">
              <Checkbox
                id={material}
                checked={selectedMaterials.includes(material)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedMaterials([...selectedMaterials, material])
                  } else {
                    setSelectedMaterials(selectedMaterials.filter((m) => m !== material))
                  }
                }}
              />
              <label htmlFor={material} className="text-sm text-blue-700">
                {material}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-blue-900 mb-3">Delivery Time</h3>
        <div className="space-y-2">
          {deliveryOptions.map((option) => (
            <div key={option} className="flex items-center space-x-2">
              <Checkbox
                id={option}
                checked={deliveryFilter.includes(option)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setDeliveryFilter([...deliveryFilter, option])
                  } else {
                    setDeliveryFilter(deliveryFilter.filter((d) => d !== option))
                  }
                }}
              />
              <label htmlFor={option} className="text-sm text-blue-700">
                {option}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-blue-900 mb-3">Minimum Rating</h3>
        <div className="px-2">
          <Slider
            value={[ratingFilter]}
            onValueChange={(value) => setRatingFilter(value[0])}
            min={3.0}
            max={5.0}
            step={0.1}
            className="mb-2"
          />
          <div className="text-center text-sm text-sky-600">{ratingFilter.toFixed(1)}+ stars</div>
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
        onClick={() => {
          setSortBy("name")
          setPriceRange([0, 10000])
          setSelectedCategories([])
          setSelectedMaterials([])
          setDeliveryFilter([])
          setRatingFilter(3.0)
        }}
      >
        Clear All Filters
      </Button>
    </div>
  )

  const CartItemCard = ({ item }: { item: CartItem }) => (
    <Card
      className={`overflow-hidden border-sky-200 hover:shadow-sky transition-all duration-300 ${!item.inStock ? "opacity-60" : ""}`}
    >
      <CardContent className="p-0">
        <div className={`${viewMode === "grid" ? "block" : "flex"}`}>
          <div className={`relative ${viewMode === "grid" ? "w-full h-48" : "w-32 h-32 flex-shrink-0"}`}>
            <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
            {item.originalPrice && (
              <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF
              </Badge>
            )}
            {!item.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge variant="destructive">Out of Stock</Badge>
              </div>
            )}
          </div>

          <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-blue-900 text-sm md:text-base">{item.name}</h3>
                <p className="text-sky-600 text-xs md:text-sm">by {item.artisan}</p>
              </div>
              <div className="flex space-x-1">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-sky-600 hover:text-sky-700">
                  <Edit3 className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-pink-500 hover:text-pink-600"
                  onClick={() => moveToWishlist(item.id)}
                >
                  <Heart className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-red-500 hover:text-red-600"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <p className="text-xs text-gray-600">
                <span className="font-medium">Customization:</span> {item.customization}
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-green-600">⭐ {item.rating}</span>
                <span className="text-blue-600">🚚 {item.deliveryTime}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0 border-sky-300 bg-transparent"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={!item.inStock}
                >
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0 border-sky-300 bg-transparent"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  disabled={!item.inStock}
                >
                  <Plus className="w-3 h-3" />
                </Button>
              </div>

              <div className="text-right">
                {item.originalPrice && <p className="text-xs text-gray-500 line-through">₹{item.originalPrice}</p>}
                <p className="font-bold text-blue-900">₹{item.price}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-sky-400" />
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Your cart is empty</h2>
            <p className="text-sky-600 mb-8">Discover amazing custom products from talented artisans</p>
            <Button className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white">
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 py-4 md:py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">Shopping Cart</h1>
            <p className="text-sky-600">
              {filteredItems.length} of {cartItems.length} items
            </p>
          </div>

          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            {/* View Mode Toggle */}
            <ToggleGroup
              type="single"
              value={viewMode}
              onValueChange={(value) => value && setViewMode(value as "grid" | "list")}
            >
              <ToggleGroupItem value="grid" aria-label="Grid view" className="border-sky-300">
                <Grid className="w-4 h-4" />
              </ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label="List view" className="border-sky-300">
                <List className="w-4 h-4" />
              </ToggleGroupItem>
            </ToggleGroup>

            {/* Mobile Filter Button */}
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-sky-300 text-blue-700 bg-transparent">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="text-blue-900">Filters & Sort</SheetTitle>
                </SheetHeader>
                <ScrollArea className="h-full mt-6">
                  <FilterContent />
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block">
            <Card className="border-sky-200 sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <SlidersHorizontal className="w-5 h-5 text-blue-600 mr-2" />
                  <h2 className="text-lg font-semibold text-blue-900">Filters & Sort</h2>
                </div>
                <FilterContent />
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
                  {filteredItems.map((item) => (
                    <CartItemCard key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="border-sky-200 sticky top-24">
                  <CardContent className="p-6">
                    <h2 className="text-lg font-semibold text-blue-900 mb-4">Order Summary</h2>

                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-sky-600">
                          Subtotal ({filteredItems.reduce((sum, item) => sum + item.quantity, 0)} items)
                        </span>
                        <span className="font-medium text-blue-900">₹{subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-sky-600">GST (18%)</span>
                        <span className="font-medium text-blue-900">₹{tax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Delivery</span>
                        <span className="font-medium">FREE</span>
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <div className="flex justify-between text-lg font-bold text-blue-900 mb-6">
                      <span>Total</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white mb-3">
                      Proceed to Checkout
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
                    >
                      Continue Shopping
                    </Button>

                    <div className="mt-4 p-3 bg-sky-50 rounded-lg">
                      <p className="text-xs text-sky-700 text-center">🔒 Secure checkout with 256-bit SSL encryption</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
