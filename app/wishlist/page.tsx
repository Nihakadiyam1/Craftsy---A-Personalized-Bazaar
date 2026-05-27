"use client"

import { useState } from "react"
import {
  Heart,
  ShoppingCart,
  Share2,
  Plus,
  Edit3,
  Filter,
  Grid,
  List,
  Star,
  Truck,
  SlidersHorizontal,
  StickyNote,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

interface WishlistItem {
  id: string
  name: string
  artisan: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviewCount: number
  deliveryTime: string
  category: string
  material: string
  isCustomizable: boolean
  isOnSale: boolean
  inStock: boolean
  dateAdded: Date
  note?: string
  wishlistId: string
}

interface Wishlist {
  id: string
  name: string
  isDefault: boolean
  itemCount: number
}

export default function WishlistPage() {
  const [wishlists, setWishlists] = useState<Wishlist[]>([
    { id: "default", name: "My Wishlist", isDefault: true, itemCount: 4 },
    { id: "wedding", name: "Wedding Collection", isDefault: false, itemCount: 2 },
    { id: "gifts", name: "Gift Ideas", isDefault: false, itemCount: 1 },
  ])

  const [activeWishlist, setActiveWishlist] = useState("default")
  const [newWishlistName, setNewWishlistName] = useState("")
  const [showNewWishlistDialog, setShowNewWishlistDialog] = useState(false)

  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: "1",
      name: "Custom Embroidered Kurta",
      artisan: "Riya Sharma",
      price: 2499,
      originalPrice: 2999,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.8,
      reviewCount: 124,
      deliveryTime: "7-10 days",
      category: "Clothing",
      material: "Cotton",
      isCustomizable: true,
      isOnSale: true,
      inStock: true,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      note: "Perfect for Diwali celebration",
      wishlistId: "default",
    },
    {
      id: "2",
      name: "Handcrafted Silver Bracelet",
      artisan: "Arjun Patel",
      price: 1899,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviewCount: 89,
      deliveryTime: "5-7 days",
      category: "Ornaments",
      material: "Silver",
      isCustomizable: true,
      isOnSale: false,
      inStock: true,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
      wishlistId: "default",
    },
    {
      id: "3",
      name: "Wooden Photo Frame",
      artisan: "Kiran Das",
      price: 899,
      originalPrice: 1199,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.6,
      reviewCount: 67,
      deliveryTime: "12-15 days",
      category: "Gifts",
      material: "Wood",
      isCustomizable: true,
      isOnSale: true,
      inStock: false,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
      note: "For anniversary gift",
      wishlistId: "default",
    },
    {
      id: "4",
      name: "Silk Saree with Gold Border",
      artisan: "Meera Devi",
      price: 4999,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.7,
      reviewCount: 156,
      deliveryTime: "10-14 days",
      category: "Clothing",
      material: "Silk",
      isCustomizable: false,
      isOnSale: false,
      inStock: true,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1),
      wishlistId: "default",
    },
    {
      id: "5",
      name: "Gold Plated Earrings",
      artisan: "Priya Mehta",
      price: 1599,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.5,
      reviewCount: 78,
      deliveryTime: "8-12 days",
      category: "Ornaments",
      material: "Gold Plated",
      isCustomizable: true,
      isOnSale: false,
      inStock: true,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
      wishlistId: "wedding",
    },
    {
      id: "6",
      name: "Traditional Lehenga",
      artisan: "Sunita Agarwal",
      price: 8999,
      originalPrice: 10999,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.9,
      reviewCount: 203,
      deliveryTime: "15-20 days",
      category: "Clothing",
      material: "Silk",
      isCustomizable: true,
      isOnSale: true,
      inStock: true,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
      note: "For wedding ceremony",
      wishlistId: "wedding",
    },
    {
      id: "7",
      name: "Ceramic Tea Set",
      artisan: "Rajesh Kumar",
      price: 1299,
      image: "/placeholder.svg?height=300&width=300",
      rating: 4.4,
      reviewCount: 45,
      deliveryTime: "6-9 days",
      category: "Gifts",
      material: "Ceramic",
      isCustomizable: false,
      isOnSale: false,
      inStock: true,
      dateAdded: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6),
      wishlistId: "gifts",
    },
  ])

  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("recent")
  const [priceRange, setPriceRange] = useState([0, 20000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [quickFilters, setQuickFilters] = useState<string[]>([])
  const [ratingFilter, setRatingFilter] = useState(3.0)
  const [showFilters, setShowFilters] = useState(false)
  const [editingNote, setEditingNote] = useState<string | null>(null)
  const [noteText, setNoteText] = useState("")

  const categories = ["Clothing", "Ornaments", "Gifts"]
  const materials = ["Cotton", "Silk", "Silver", "Wood", "Leather", "Gold Plated", "Ceramic"]
  const quickFilterOptions = ["Customizable", "On Sale", "In Stock", "With Notes"]

  const currentWishlistItems = wishlistItems.filter((item) => item.wishlistId === activeWishlist)

  const createNewWishlist = () => {
    if (newWishlistName.trim()) {
      const newWishlist: Wishlist = {
        id: Date.now().toString(),
        name: newWishlistName.trim(),
        isDefault: false,
        itemCount: 0,
      }
      setWishlists([...wishlists, newWishlist])
      setNewWishlistName("")
      setShowNewWishlistDialog(false)
    }
  }

  const removeFromWishlist = (id: string) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id))
    // Update wishlist item count
    setWishlists(wishlists.map((w) => (w.id === activeWishlist ? { ...w, itemCount: w.itemCount - 1 } : w)))
  }

  const addToCart = (id: string) => {
    console.log("Added to cart:", id)
  }

  const moveToWishlist = (itemId: string, targetWishlistId: string) => {
    setWishlistItems(
      wishlistItems.map((item) => (item.id === itemId ? { ...item, wishlistId: targetWishlistId } : item)),
    )
    // Update item counts
    setWishlists(
      wishlists.map((w) => {
        if (w.id === activeWishlist) return { ...w, itemCount: w.itemCount - 1 }
        if (w.id === targetWishlistId) return { ...w, itemCount: w.itemCount + 1 }
        return w
      }),
    )
  }

  const saveNote = (itemId: string, note: string) => {
    setWishlistItems(
      wishlistItems.map((item) => (item.id === itemId ? { ...item, note: note.trim() || undefined } : item)),
    )
    setEditingNote(null)
    setNoteText("")
  }

  const shareWishlist = () => {
    const currentWishlist = wishlists.find((w) => w.id === activeWishlist)
    if (currentWishlist) {
      navigator.clipboard.writeText(`Check out my ${currentWishlist.name} on Craftsy!`)
      // Show toast notification
    }
  }

  const filteredItems = currentWishlistItems
    .filter((item) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) return false
      if (selectedMaterials.length > 0 && !selectedMaterials.includes(item.material)) return false
      if (item.price < priceRange[0] || item.price > priceRange[1]) return false
      if (item.rating < ratingFilter) return false
      if (quickFilters.includes("Customizable") && !item.isCustomizable) return false
      if (quickFilters.includes("On Sale") && !item.isOnSale) return false
      if (quickFilters.includes("In Stock") && !item.inStock) return false
      if (quickFilters.includes("With Notes") && !item.note) return false
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return b.dateAdded.getTime() - a.dateAdded.getTime()
        case "name":
          return a.name.localeCompare(b.name)
        case "price-low":
          return a.price - b.price
        case "price-high":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "delivery":
          return Number.parseInt(a.deliveryTime.split("-")[0]) - Number.parseInt(b.deliveryTime.split("-")[0])
        default:
          return 0
      }
    })

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-medium text-blue-900 mb-3">Quick Filters</h3>
        <div className="space-y-2">
          {quickFilterOptions.map((filter) => (
            <div key={filter} className="flex items-center space-x-2">
              <Checkbox
                id={filter}
                checked={quickFilters.includes(filter)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setQuickFilters([...quickFilters, filter])
                  } else {
                    setQuickFilters(quickFilters.filter((f) => f !== filter))
                  }
                }}
              />
              <label htmlFor={filter} className="text-sm text-blue-700">
                {filter}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-blue-900 mb-3">Sort By</h3>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="border-sky-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Recently Added</SelectItem>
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
          <Slider value={priceRange} onValueChange={setPriceRange} max={20000} step={100} className="mb-2" />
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
          setSortBy("recent")
          setPriceRange([0, 20000])
          setSelectedCategories([])
          setSelectedMaterials([])
          setQuickFilters([])
          setRatingFilter(3.0)
        }}
      >
        Clear All Filters
      </Button>
    </div>
  )

  const WishlistItemCard = ({ item }: { item: WishlistItem }) => (
    <Card
      className={`overflow-hidden border-sky-200 hover:shadow-sky transition-all duration-300 ${!item.inStock ? "opacity-60" : ""}`}
    >
      <CardContent className="p-0">
        <div className={`${viewMode === "grid" ? "block" : "flex"}`}>
          <div className={`relative ${viewMode === "grid" ? "w-full h-48" : "w-32 h-32 flex-shrink-0"}`}>
            <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
            {item.isOnSale && (
              <Badge className="absolute top-2 left-2 bg-red-500 text-white">
                {item.originalPrice && Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF
              </Badge>
            )}
            {item.isCustomizable && (
              <Badge className="absolute top-2 right-2 bg-gradient-to-r from-sky-500 to-blue-600 text-white">
                Customizable
              </Badge>
            )}
            {!item.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge variant="destructive">Out of Stock</Badge>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="absolute bottom-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white text-red-500 hover:text-red-600"
              onClick={() => removeFromWishlist(item.id)}
            >
              <Heart className="w-4 h-4 fill-current" />
            </Button>
          </div>

          <div className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-blue-900 text-sm md:text-base">{item.name}</h3>
                <p className="text-sky-600 text-xs md:text-sm">by {item.artisan}</p>
              </div>
              <div className="flex space-x-1">
                <Select onValueChange={(value) => moveToWishlist(item.id, value)}>
                  <SelectTrigger className="h-8 w-8 p-0 border-sky-300">
                    <Edit3 className="w-3 h-3" />
                  </SelectTrigger>
                  <SelectContent>
                    {wishlists
                      .filter((w) => w.id !== activeWishlist)
                      .map((wishlist) => (
                        <SelectItem key={wishlist.id} value={wishlist.id}>
                          Move to {wishlist.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-sky-600 hover:text-sky-700">
                  <Share2 className="w-3 h-3" />
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-2">
              <div className="flex items-center">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-600 ml-1">{item.rating}</span>
              </div>
              <span className="text-xs text-gray-500">({item.reviewCount} reviews)</span>
            </div>

            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center text-xs text-blue-600">
                <Truck className="w-3 h-3 mr-1" />
                {item.deliveryTime}
              </div>
              <Badge variant="outline" className="text-xs border-sky-300 text-sky-700">
                {item.material}
              </Badge>
            </div>

            {item.note && (
              <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <StickyNote className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-yellow-800">{item.note}</p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-3">
              <div>
                {item.originalPrice && <p className="text-xs text-gray-500 line-through">₹{item.originalPrice}</p>}
                <p className="font-bold text-blue-900">₹{item.price}</p>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs border-sky-300 text-sky-700 hover:bg-sky-50 bg-transparent"
                  onClick={() => {
                    setEditingNote(item.id)
                    setNoteText(item.note || "")
                  }}
                >
                  <StickyNote className="w-3 h-3 mr-1" />
                  Note
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
                  onClick={() => addToCart(item.id)}
                  disabled={!item.inStock}
                >
                  <ShoppingCart className="w-3 h-3 mr-1" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 py-4 md:py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-blue-900 mb-2">My Wishlists</h1>
            <p className="text-sky-600">
              {filteredItems.length} of {currentWishlistItems.length} items in current wishlist
            </p>
          </div>

          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <Button
              variant="outline"
              size="sm"
              className="border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
              onClick={shareWishlist}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>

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
            {/* Wishlist Tabs */}
            <Tabs value={activeWishlist} onValueChange={setActiveWishlist} className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <TabsList className="bg-sky-50 border border-sky-200">
                  {wishlists.map((wishlist) => (
                    <TabsTrigger
                      key={wishlist.id}
                      value={wishlist.id}
                      className="data-[state=active]:bg-white data-[state=active]:text-blue-900"
                    >
                      {wishlist.name}
                      <Badge variant="secondary" className="ml-2 bg-sky-100 text-sky-700">
                        {wishlist.itemCount}
                      </Badge>
                    </TabsTrigger>
                  ))}
                </TabsList>

                <Dialog open={showNewWishlistDialog} onOpenChange={setShowNewWishlistDialog}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      New Wishlist
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Create New Wishlist</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Input
                        placeholder="Wishlist name"
                        value={newWishlistName}
                        onChange={(e) => setNewWishlistName(e.target.value)}
                        className="border-sky-200"
                      />
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setShowNewWishlistDialog(false)}>
                          Cancel
                        </Button>
                        <Button
                          onClick={createNewWishlist}
                          className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
                        >
                          Create
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {wishlists.map((wishlist) => (
                <TabsContent key={wishlist.id} value={wishlist.id}>
                  {filteredItems.length === 0 ? (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 bg-gradient-to-br from-pink-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Heart className="w-12 h-12 text-pink-400" />
                      </div>
                      <h3 className="text-xl font-bold text-blue-900 mb-4">{wishlist.name} is empty</h3>
                      <p className="text-sky-600 mb-8">Start adding products to this wishlist</p>
                      <Button className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white">
                        Discover Products
                      </Button>
                    </div>
                  ) : (
                    <div
                      className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}
                    >
                      {filteredItems.map((item) => (
                        <WishlistItemCard key={item.id} item={item} />
                      ))}
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>

        {/* Note Editing Dialog */}
        <Dialog open={editingNote !== null} onOpenChange={() => setEditingNote(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Note</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Textarea
                placeholder="Add a personal note about this item..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="border-sky-200"
                rows={3}
              />
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setEditingNote(null)}>
                  Cancel
                </Button>
                <Button
                  onClick={() => editingNote && saveNote(editingNote, noteText)}
                  className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
                >
                  Save Note
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
