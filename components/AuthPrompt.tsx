"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { X, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AuthPrompt() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Check if user has dismissed the prompt
    const dismissed = localStorage.getItem("auth-prompt-dismissed")
    if (dismissed) {
      setIsDismissed(true)
      return
    }

    // Show prompt after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
    setIsDismissed(true)
    localStorage.setItem("auth-prompt-dismissed", "true")
  }

  if (isDismissed || !isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fadeInUp">
      <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600 text-white rounded-2xl shadow-2xl p-6 max-w-sm border border-sky-300">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 text-white/80 hover:text-white transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center space-x-2 mb-3">
          <Sparkles className="w-5 h-5 text-cyan-300" />
          <h3 className="font-bold text-lg">Join Craftsy Today!</h3>
        </div>

        <p className="text-blue-100 text-sm mb-4">
          Discover amazing custom crafts and connect with talented artisans. Sign up now and get exclusive offers!
        </p>

        <div className="flex space-x-2">
          <Button asChild size="sm" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold flex-1">
            <Link href="/auth/signup">
              Sign Up
              <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
          >
            <Link href="/auth/signin">Sign In</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
