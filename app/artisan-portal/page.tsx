import Image from "next/image"
import { Users, TrendingUp, Heart, ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Join as Artisan - Craftsy Partner Portal",
  description:
    "Join Craftsy as an artisan and showcase your traditional crafts to customers worldwide. Earn more, grow your business, and preserve Indian heritage.",
}

const benefits = [
  {
    icon: TrendingUp,
    title: "Increase Your Income",
    description: "Earn 70% commission on every sale with no hidden fees",
  },
  {
    icon: Users,
    title: "Reach More Customers",
    description: "Access to thousands of customers across India and globally",
  },
  {
    icon: Heart,
    title: "Preserve Heritage",
    description: "Help keep traditional Indian crafts alive for future generations",
  },
]

const successStories = [
  {
    name: "Rajesh Kumar",
    craft: "Silver Jewelry",
    location: "Udaipur",
    income: "₹45,000/month",
    image: "/placeholder.svg?height=100&width=100",
    story: "Increased my monthly income by 300% after joining Craftsy",
  },
  {
    name: "Meera Devi",
    craft: "Block Printing",
    location: "Sanganer",
    income: "₹38,000/month",
    image: "/placeholder.svg?height=100&width=100",
    story: "Now I can support my family and teach my craft to others",
  },
]

export default function ArtisanPortalPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-terracotta-50 via-mustard-50 to-indigo-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-indigo-900 mb-6">
                Turn Your Craft Into
                <span className="text-terracotta-600"> Income</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Join thousands of artisans who are earning more by showcasing their traditional crafts on Craftsy. No
                investment required, just your skills and passion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-terracotta-600 hover:bg-terracotta-700">
                  Start Selling Today
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-indigo-600 text-indigo-600 bg-transparent">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Artisan working on traditional crafts"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">Why Join Craftsy?</h2>
            <p className="text-lg text-gray-600">Grow your craft business with our support</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-terracotta-500 to-mustard-500 rounded-2xl flex items-center justify-center mb-4">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-indigo-900">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gradient-to-br from-cream-50 to-terracotta-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600">See how artisans are thriving with Craftsy</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <Image
                      src={story.image || "/placeholder.svg"}
                      alt={story.name}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-indigo-900">{story.name}</h3>
                      <p className="text-sm text-gray-600">
                        {story.craft} • {story.location}
                      </p>
                      <div className="flex items-center mt-1">
                        <Star className="w-4 h-4 text-mustard-500 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">4.9 rating</span>
                      </div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-lg font-bold text-terracotta-600">{story.income}</div>
                      <div className="text-xs text-gray-500">avg. monthly</div>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{story.story}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-indigo-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Start selling in 4 simple steps</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Sign Up", description: "Create your artisan profile with your craft details" },
              {
                step: "2",
                title: "Upload Products",
                description: "Add photos and descriptions of your handmade items",
              },
              { step: "3", title: "Get Orders", description: "Receive custom orders from customers nationwide" },
              { step: "4", title: "Earn Money", description: "Complete orders and receive payments directly" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-terracotta-500 to-mustard-500 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-indigo-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-terracotta-600 to-mustard-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-terracotta-100 mb-8">
            Join over 500+ artisans who are already earning with Craftsy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-terracotta-600 hover:bg-gray-100">
              Register as Artisan
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-terracotta-600 bg-transparent"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
