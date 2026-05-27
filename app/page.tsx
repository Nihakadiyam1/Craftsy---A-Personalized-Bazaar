import Hero from "@/components/Hero"
import CategoryHighlights from "@/components/CategoryHighlights"
import FeaturedArtisans from "@/components/FeaturedArtisans"
import WhyCraftsy from "@/components/WhyCraftsy"
import SEOContent from "@/components/SEOContent"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Craftsy - India's Premier Custom Handicraft Marketplace",
  description:
    "Discover authentic Indian handicrafts, custom clothing, and personalized gifts from skilled local artisans. Traditional craftsmanship meets modern convenience.",
  alternates: {
    canonical: "https://craftsy.in",
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryHighlights />
      <FeaturedArtisans />
      <WhyCraftsy />
      <SEOContent />
    </>
  )
}
