"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Mail, Phone, ArrowRight, ArrowLeft, Sparkles, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/AuthContext"

export default function ForgotPasswordPage() {
  const { requestPasswordReset, isLoading } = useAuth()
  const [method, setMethod] = useState<"email" | "phone">("email")
  const [contact, setContact] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!contact.trim()) {
      setError("Please enter your email address")
      return
    }

    // Basic email validation
    if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      setError("Please enter a valid email address")
      return
    }

    try {
      const result = await requestPasswordReset(contact)

      if (result.success) {
        setIsSubmitted(true)
      } else {
        setError(result.error || "Failed to send reset instructions")
      }
    } catch (error) {
      setError("An unexpected error occurred. Please try again.")
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 craft-pattern-dots opacity-30"></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-sky-400 rounded-full opacity-20 animate-blue-float"></div>
        <div className="absolute bottom-32 right-16 w-16 h-16 bg-blue-400 rounded-full opacity-25 animate-blue-float delay-1000"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-sky-200 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Check Your Email</h2>
            <p className="text-blue-700 mb-2">We've sent password reset instructions to:</p>
            <p className="font-medium text-blue-900 mb-6 bg-sky-50 rounded-lg p-3">{contact}</p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <p className="text-amber-800 text-sm">
                <strong>Important:</strong> The reset link will expire in 15 minutes. Check your spam folder if you
                don't see the email.
              </p>
            </div>
            <div className="space-y-3">
              <Button
                onClick={() => {
                  setIsSubmitted(false)
                  setContact("")
                  setError("")
                }}
                variant="outline"
                className="w-full h-12 border-sky-200 text-blue-600 hover:bg-sky-50"
              >
                Send Another Email
              </Button>
              <Button
                asChild
                className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold rounded-xl"
              >
                <Link href="/auth/signin">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Sign In
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 craft-pattern-dots opacity-30"></div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-sky-400 rounded-full opacity-20 animate-blue-float"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-blue-400 rounded-full opacity-25 animate-blue-float delay-1000"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient-blue">Craftsy</h1>
              <p className="text-xs text-sky-600 font-medium">Your Personalized Bazaar</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Sparkles className="w-5 h-5 text-blue-500" />
            <h2 className="text-2xl font-bold text-blue-900">Reset Password</h2>
            <Sparkles className="w-5 h-5 text-sky-500" />
          </div>
          <p className="text-blue-700">Enter your email to receive reset instructions</p>
        </div>

        {/* Reset Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-sky-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Method Toggle */}
            <div className="flex bg-sky-50 rounded-2xl p-1">
              <button
                type="button"
                onClick={() => setMethod("email")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                  method === "email"
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg"
                    : "text-blue-600 hover:bg-sky-100"
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </button>
              <button
                type="button"
                onClick={() => setMethod("phone")}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                  method === "phone"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                    : "text-blue-600 hover:bg-sky-100"
                }`}
                disabled
              >
                <Phone className="w-4 h-4" />
                <span>Phone (Soon)</span>
              </button>
            </div>

            {/* Error Alert */}
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-700">{error}</AlertDescription>
              </Alert>
            )}

            {/* Contact Input */}
            <div className="space-y-2">
              <Label htmlFor="contact" className="text-blue-900 font-medium">
                Email Address
              </Label>
              <Input
                id="contact"
                type="email"
                placeholder="Enter your email address"
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value)
                  setError("") // Clear error when user types
                }}
                className="h-12 border-sky-200 focus:border-blue-400 focus:ring-blue-200 rounded-xl bg-sky-50/50"
                required
                disabled={isLoading}
              />
              <p className="text-xs text-blue-500">We'll send you a secure link to reset your password</p>
            </div>

            {/* Demo Email Helper */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 text-sm font-medium mb-2">Demo Accounts:</p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setContact("priya@example.com")}
                  className="block text-xs text-blue-600 hover:text-blue-800 hover:underline"
                >
                  priya@example.com (Customer)
                </button>
                <button
                  type="button"
                  onClick={() => setContact("arjun@example.com")}
                  className="block text-xs text-blue-600 hover:text-blue-800 hover:underline"
                >
                  arjun@example.com (Artisan)
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading || !contact.trim()}
              className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-sky hover:shadow-blue transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Sending...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <span>Send Reset Instructions</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </Button>
          </form>

          {/* Back to Sign In */}
          <div className="text-center mt-6">
            <Link
              href="/auth/signin"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-sky-600 font-medium transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
