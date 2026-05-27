import { Shield, Clock, Heart, Truck, Users, Award } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Every product is quality-checked before delivery",
    color: "from-sky-500 to-sky-600",
    hoverColor: "group-hover:from-sky-400 group-hover:to-sky-500",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most custom orders completed within 7-14 days",
    color: "from-blue-500 to-blue-600",
    hoverColor: "group-hover:from-blue-400 group-hover:to-blue-500",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Each piece crafted with passion and attention to detail",
    color: "from-indigo-500 to-indigo-600",
    hoverColor: "group-hover:from-indigo-400 group-hover:to-indigo-500",
  },
  {
    icon: Truck,
    title: "Safe Delivery",
    description: "Secure packaging and reliable shipping nationwide",
    color: "from-cyan-500 to-cyan-600",
    hoverColor: "group-hover:from-cyan-400 group-hover:to-cyan-500",
  },
  {
    icon: Users,
    title: "Direct Connection",
    description: "Chat directly with artisans throughout the process",
    color: "from-blue-600 to-indigo-600",
    hoverColor: "group-hover:from-blue-500 group-hover:to-indigo-500",
  },
  {
    icon: Award,
    title: "Authentic Crafts",
    description: "Supporting traditional Indian craftsmanship",
    color: "from-sky-600 to-cyan-600",
    hoverColor: "group-hover:from-sky-500 group-hover:to-cyan-500",
  },
]

export default function WhyCraftsy() {
  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">Why Choose Craftsy?</h2>
          <p className="text-lg text-blue-700 max-w-2xl mx-auto">
            We bridge the gap between traditional craftsmanship and modern convenience
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-3xl hover:bg-gradient-to-br hover:from-white hover:to-sky-50 transition-all duration-300 group transform hover:-translate-y-2 hover:shadow-xl border border-sky-100 hover:border-blue-200"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${benefit.color} ${benefit.hoverColor} rounded-2xl mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg`}
              >
                <benefit.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">{benefit.title}</h3>
              <p className="text-blue-700">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
