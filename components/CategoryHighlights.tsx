import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    id: "clothing",
    title: "Custom Clothing",
    description: "Traditional & modern wear tailored to perfection",
    image: "/placeholder.svg?height=300&width=400",
    href: "/browse/clothing",
    color: "from-sky-400 via-blue-500 to-indigo-600",
    shadowColor: "shadow-sky hover:shadow-blue",
  },
  {
    id: "ornaments",
    title: "Handcrafted Ornaments",
    description: "Jewelry & accessories with cultural heritage",
    image: "/placeholder.svg?height=300&width=400",
    href: "/browse/ornaments",
    color: "from-blue-400 via-indigo-500 to-cyan-600",
    shadowColor: "shadow-blue hover:shadow-indigo",
  },
  {
    id: "gifts",
    title: "Personalized Gifts",
    description: "Wedding favors, return gifts & corporate presents",
    image: "/placeholder.svg?height=300&width=400",
    href: "/browse/gifts",
    color: "from-indigo-400 via-sky-500 to-blue-600",
    shadowColor: "shadow-indigo hover:shadow-cyan",
  },
]

export default function CategoryHighlights() {
  return (
    <section className="py-16 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Explore Our Categories</h2>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            Discover authentic Indian craftsmanship across clothing, ornaments, and personalized gifts
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group relative overflow-hidden rounded-3xl ${category.shadowColor} transition-all duration-300 transform hover:-translate-y-3 hover:scale-105`}
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity duration-300`}
                ></div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/30 rounded-full animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-full animate-pulse delay-500"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                <p className="text-sm opacity-90 mb-4">{category.description}</p>
                <div className="flex items-center text-sm font-medium">
                  <span>Explore Collection</span>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
