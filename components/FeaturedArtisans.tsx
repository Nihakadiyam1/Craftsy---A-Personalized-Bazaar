import Image from "next/image"
import { Star, MapPin, Award } from "lucide-react"

const artisans = [
  {
    id: 1,
    name: "Priya Sharma",
    specialty: "Traditional Embroidery",
    location: "Jaipur, Rajasthan",
    rating: 4.9,
    reviews: 127,
    image: "/images/artisans/priya-sharma.jpg",
    badge: "Master Craftsperson",
    badgeColor: "bg-gradient-to-r from-sky-500 to-blue-600",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    specialty: "Silver Jewelry",
    location: "Udaipur, Rajasthan",
    rating: 4.8,
    reviews: 89,
    image: "/images/artisans/rajesh-kumar.jpg",
    badge: "Heritage Expert",
    badgeColor: "bg-gradient-to-r from-blue-500 to-indigo-600",
  },
  {
    id: 3,
    name: "Meera Devi",
    specialty: "Block Printing",
    location: "Sanganer, Rajasthan",
    rating: 4.9,
    reviews: 156,
    image: "/images/artisans/meera-devi.jpg",
    badge: "Traditional Master",
    badgeColor: "bg-gradient-to-r from-indigo-500 to-cyan-600",
  },
  {
    id: 4,
    name: "Arjun Patel",
    specialty: "Wooden Crafts",
    location: "Ahmedabad, Gujarat",
    rating: 4.7,
    reviews: 73,
    image: "/images/artisans/arjun-patel.jpg",
    badge: "Rising Star",
    badgeColor: "bg-gradient-to-r from-cyan-500 to-sky-600",
  },
]

export default function FeaturedArtisans() {
  return (
    <section className="py-16 bg-gradient-to-br from-indigo-50 via-sky-50 to-cyan-50 craft-pattern-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Meet Our Master Artisans</h2>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            Connect with skilled craftspeople who bring generations of expertise to every creation
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artisans.map((artisan) => (
            <div
              key={artisan.id}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-sky-200 hover:border-blue-300"
            >
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <Image
                    src={artisan.image || "/placeholder.svg"}
                    alt={`${artisan.name} - ${artisan.specialty}`}
                    width={80}
                    height={80}
                    className="rounded-full mx-auto object-cover"
                  />
                  <div className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                    <Award className="w-3 h-3 inline" />
                  </div>
                </div>

                <h3 className="font-bold text-blue-900 mb-1">{artisan.name}</h3>
                <p className="text-sky-700 font-medium text-sm mb-2">{artisan.specialty}</p>

                <div className="flex items-center justify-center text-blue-600 text-xs mb-3">
                  <MapPin className="w-3 h-3 mr-1" />
                  {artisan.location}
                </div>

                <div className="flex items-center justify-center mb-3">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-cyan-500 fill-current" />
                    <span className="ml-1 font-semibold text-sm">{artisan.rating}</span>
                    <span className="ml-1 text-blue-500 text-xs">({artisan.reviews})</span>
                  </div>
                </div>

                <div
                  className={`inline-block ${artisan.badgeColor} text-white text-xs px-3 py-1 rounded-full font-medium shadow-lg`}
                >
                  {artisan.badge}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
