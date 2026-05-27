import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Users, Award, LogIn } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative bg-craft-blue animate-blue-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium text-blue-700 border border-sky-200">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span>{"India's Premier Custom Craft Marketplace"}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient-blue">Custom Crafts,</span>
                <br />
                <span className="text-gradient-ocean">Endless</span>
                <br />
                <span className="text-gradient-deep">Possibilities</span>
              </h1>

              <p className="text-lg text-blue-100 max-w-lg">
                {
                  "Connect with skilled Indian artisans to create personalized clothing, ornaments, and gifts. Traditional craftsmanship meets modern convenience."
                }
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white rounded-full px-8 py-3 font-semibold shadow-sky hover:shadow-blue transition-all duration-300 transform hover:scale-105"
              >
                <Link href="/browse">
                  Start Customizing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 rounded-full px-8 py-3 font-semibold transition-all duration-300 bg-transparent backdrop-blur-sm"
              >
                <Link href="/auth/signup">Join as Artisan</Link>
              </Button>
            </div>

            {/* Quick Auth Links */}
            <div className="flex items-center space-x-4 pt-2">
              <Link
                href="/auth/signin"
                className="text-sm text-blue-200 hover:text-white transition-colors duration-200 flex items-center space-x-1"
              >
                <LogIn className="w-4 h-4" />
                <span>Already have an account? Sign in</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-sky-300" />
                <div>
                  <div className="font-bold text-white">500+</div>
                  <div className="text-sm text-blue-200">Artisans</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-cyan-300" />
                <div>
                  <div className="font-bold text-white">10k+</div>
                  <div className="text-sm text-blue-200">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero/craftsy-hero.jpg"
                alt="Indian artisans weaving, block printing, pottery and jewelry making — a collage representing custom crafts and endless possibilities"
                width={500}
                height={600}
                sizes="(max-width: 1024px) 100vw, 500px"
                className="h-auto w-full object-cover"
                priority
              />

              {/* Motto overlay badge */}
              <div className="pointer-events-none absolute bottom-6 left-6">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white/90 backdrop-blur-md px-4 py-2 text-sm font-semibold text-sky-700 shadow-lg border border-sky-100">
                  <Sparkles className="h-4 w-4 text-sky-600" />
                  <span>{"Custom Crafts • Endless Possibilities"}</span>
                </div>
              </div>
            </div>

            {/* Blue Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-sky-400 rounded-full opacity-30 animate-blue-float"></div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-blue-400 rounded-full opacity-30 animate-blue-float delay-1000"></div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-indigo-400 rounded-full opacity-20 animate-blue-float delay-500"></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-cyan-400 rounded-full opacity-25 animate-blue-float delay-1500"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
