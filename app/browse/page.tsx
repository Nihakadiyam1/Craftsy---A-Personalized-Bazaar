import ProductGrid from "@/components/ProductGrid"
import FilterSidebar from "@/components/FilterSidebar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Browse Custom Products - Craftsy",
  description:
    "Discover thousands of custom products from skilled Indian artisans. Filter by category, price, delivery time, and more.",
}

export default function BrowsePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-indigo-900 mb-2">Browse Products</h1>
        <p className="text-gray-600">Discover unique custom products from skilled artisans across India</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <FilterSidebar />
        </div>
        <div className="lg:col-span-3">
          <ProductGrid />
        </div>
      </div>
    </div>
  )
}
