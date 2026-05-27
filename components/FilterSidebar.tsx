"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

const categories = [
  { id: "clothing", label: "Clothing", count: 245 },
  { id: "ornaments", label: "Ornaments", count: 189 },
  { id: "gifts", label: "Gifts", count: 156 },
]

const materials = [
  { id: "cotton", label: "Cotton", count: 89 },
  { id: "silk", label: "Silk", count: 67 },
  { id: "silver", label: "Silver", count: 45 },
  { id: "wood", label: "Wood", count: 34 },
]

const deliveryTimes = [
  { id: "7days", label: "7 days or less", count: 123 },
  { id: "14days", label: "14 days or less", count: 234 },
  { id: "30days", label: "30 days or less", count: 345 },
]

export default function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([500, 5000])
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    material: true,
    delivery: true,
    rating: true,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-indigo-900 flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          Filters
        </h2>
        <Button variant="ghost" size="sm" className="text-terracotta-600">
          Clear All
        </Button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("category")}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Category
          {expandedSections.category ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.category && (
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox id={category.id} />
                <Label htmlFor={category.id} className="text-sm text-gray-700 flex-1">
                  {category.label}
                </Label>
                <span className="text-xs text-gray-500">({category.count})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Price Range
          {expandedSections.price ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={10000}
              min={100}
              step={100}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>₹{priceRange[0]}</span>
              <span>₹{priceRange[1]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Material Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("material")}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Material
          {expandedSections.material ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.material && (
          <div className="space-y-2">
            {materials.map((material) => (
              <div key={material.id} className="flex items-center space-x-2">
                <Checkbox id={material.id} />
                <Label htmlFor={material.id} className="text-sm text-gray-700 flex-1">
                  {material.label}
                </Label>
                <span className="text-xs text-gray-500">({material.count})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delivery Time Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("delivery")}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Delivery Time
          {expandedSections.delivery ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.delivery && (
          <div className="space-y-2">
            {deliveryTimes.map((time) => (
              <div key={time.id} className="flex items-center space-x-2">
                <Checkbox id={time.id} />
                <Label htmlFor={time.id} className="text-sm text-gray-700 flex-1">
                  {time.label}
                </Label>
                <span className="text-xs text-gray-500">({time.count})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rating Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("rating")}
          className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
        >
          Rating
          {expandedSections.rating ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSections.rating && (
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center space-x-2">
                <Checkbox id={`rating-${rating}`} />
                <Label htmlFor={`rating-${rating}`} className="text-sm text-gray-700 flex-1">
                  {rating}+ Stars
                </Label>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
