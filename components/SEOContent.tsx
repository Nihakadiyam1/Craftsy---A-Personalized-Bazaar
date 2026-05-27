import { CheckCircle, Users, Zap, Globe } from "lucide-react"

export default function SEOContent() {
  const features = [
    {
      icon: CheckCircle,
      title: "100% Authentic Crafts",
      description: "Each piece handmade by verified artisans preserving traditional techniques",
    },
    {
      icon: Users,
      title: "Direct Artisan Connection",
      description: "Support traditional craftspeople and build lasting relationships",
    },
    {
      icon: Zap,
      title: "Complete Customization",
      description: "Create uniquely yours - from colors to custom designs",
    },
    {
      icon: Globe,
      title: "Global Reach, Local Roots",
      description: "Indian heritage crafts reaching customers worldwide",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Message */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
            India's Traditional Craftsmanship Meets Modern Convenience
          </h2>
          <p className="text-lg text-blue-700">
            Craftsy brings centuries of Indian handicraft heritage to your fingertips. Shop authentic, customizable
            products directly from skilled artisans, ensuring fair compensation and cultural preservation.
          </p>
        </div>

        {/* Key Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-blue-100"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-blue-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-blue-700">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white text-center">
          <div className="grid sm:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl sm:text-4xl font-bold">500+</div>
              <p className="text-blue-100 mt-1">Skilled Artisans</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold">10,000+</div>
              <p className="text-blue-100 mt-1">Unique Products</p>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold">98%</div>
              <p className="text-blue-100 mt-1">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
