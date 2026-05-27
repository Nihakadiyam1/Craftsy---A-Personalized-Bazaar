"use client"

import { Palette, Sparkles, Heart } from "lucide-react"

export default function ColorfulBanner() {
  return (
    <div className="bg-craft-rainbow animate-gradient py-3 px-4 text-center text-white font-medium text-sm relative overflow-hidden">
      <div className="flex items-center justify-center space-x-2">
        <Palette className="w-4 h-4 animate-pulse" />
        <span>🎨 Bring Your Creative Vision to Life with Custom Crafts! 🌈</span>
        <Sparkles className="w-4 h-4 animate-pulse" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
        <Heart className="w-3 h-3 text-white/60 animate-pulse" />
      </div>
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <Heart className="w-3 h-3 text-white/60 animate-pulse delay-500" />
      </div>
    </div>
  )
}
