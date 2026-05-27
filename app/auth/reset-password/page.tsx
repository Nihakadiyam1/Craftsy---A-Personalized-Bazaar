"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Lock, Eye, EyeOff, CheckCircle, AlertCircle, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/AuthContext"

export default function ResetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { resetPassword, verifyResetToken, isLoading } = useAuth()

  const [token, setToken] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [isTokenValid, setIsTokenValid] = useState<boolean | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  // Password strength indicators
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  })

  useEffect(() => {
    const tokenParam = searchParams.get("token")
    if (tokenParam) {
      setToken(tokenParam)
      verifyToken(tokenParam)
    } else {
      setError("Invalid reset link. Please request a new password reset.")
      setIsTokenValid(false)
    }
  }, [searchParams])

  useEffect(() => {
    // Update password strength indicators
    setPasswordStrength({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    })
  }, [password])

  const verifyToken = async (tokenToVerify: string) => {
    try {
      const result = await verifyResetToken(tokenToVerify)

      if (result.valid && result.email) {
        setIsTokenValid(true)
        setEmail(result.email)
      } else {
        setIsTokenValid(false)
        setError(result.error || "Invalid or expired reset token")
      }
    } catch (error) {
      setIsTokenValid(false)
      setError("Failed to verify reset token")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (password.length < 8) {
      setError("Password must be at least 8 characters long")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    // Check password strength
    const strongPassword = Object.values(passwordStrength).filter(Boolean).length >= 3
    if (!strongPassword) {
      setError("Password should contain at least 3 of: uppercase, lowercase, number, special character")
      return
    }

    try {
      const result = await resetPassword(token, password)

      if (result.success) {
        setIsSuccess(true)
      } else {
        setError(result.error || "Failed to reset password")
      }
    } catch (error) {
      setError("An unexpected error occurred. Please try again.")
    }
  }

  // Success state
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 craft-pattern-dots opacity-30"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-sky-200 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Password Reset Successful!</h2>
            <p className="text-blue-700 mb-6">
              Your password has been successfully updated. You can now sign in with your new password.
            </p>
            <Button
              onClick={() => router.push("/auth/signin")}
              className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold rounded-xl"
            >
              <span>Continue to Sign In</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Invalid token state
  if (isTokenValid === false) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        {/* Background Pattern */}
        <div className="absolute inset-0 craft-pattern-dots opacity-30"></div>

        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-sky-200 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-blue-900 mb-4">Invalid Reset Link</h2>
            <p className="text-blue-700 mb-6">
              {error || "This password reset link is invalid or has expired. Please request a new one."}
            </p>
            <div className="space-y-3">
              <Button
                asChild
                className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold rounded-xl"
              >
                <Link href="/auth/forgot-password">Request New Reset Link</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full h-12 border-sky-200 text-blue-600 hover:bg-sky-50 bg-transparent"
              >
                <Link href="/auth/signin">Back to Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Loading state
  if (isTokenValid === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md relative z-10">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-sky-200 text-center">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-blue-700">Verifying reset link...</p>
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
            <h2 className="text-2xl font-bold text-blue-900">Set New Password</h2>
            <Sparkles className="w-5 h-5 text-sky-500" />
          </div>
          <p className="text-blue-700">Create a strong password for your account</p>
          {email && (
            <p className="text-sm text-blue-600 mt-2 bg-sky-50 rounded-lg p-2">
              Resetting password for: <span className="font-medium">{email}</span>
            </p>
          )}
        </div>

        {/* Reset Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-sky-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Alert */}
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-red-700">{error}</AlertDescription>
              </Alert>
            )}

            {/* New Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-blue-900 font-medium">
                New Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 border-sky-200 focus:border-blue-400 focus:ring-blue-200 rounded-xl bg-sky-50/50 pr-12"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500 hover:text-blue-700"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Password Strength Indicators */}
            {password && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-blue-900">Password Requirements:</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div
                    className={`flex items-center space-x-2 ${passwordStrength.length ? "text-green-600" : "text-gray-500"}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${passwordStrength.length ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                    <span>8+ characters</span>
                  </div>
                  <div
                    className={`flex items-center space-x-2 ${passwordStrength.uppercase ? "text-green-600" : "text-gray-500"}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${passwordStrength.uppercase ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                    <span>Uppercase</span>
                  </div>
                  <div
                    className={`flex items-center space-x-2 ${passwordStrength.lowercase ? "text-green-600" : "text-gray-500"}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${passwordStrength.lowercase ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                    <span>Lowercase</span>
                  </div>
                  <div
                    className={`flex items-center space-x-2 ${passwordStrength.number ? "text-green-600" : "text-gray-500"}`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${passwordStrength.number ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                    <span>Number</span>
                  </div>
                </div>
              </div>
            )}

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-blue-900 font-medium">
                Confirm New Password
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-12 border-sky-200 focus:border-blue-400 focus:ring-blue-200 rounded-xl bg-sky-50/50 pr-12"
                  required
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500 hover:text-blue-700"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-500">Passwords do not match</p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading || !password || !confirmPassword || password !== confirmPassword}
              className="w-full h-12 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold rounded-xl shadow-sky hover:shadow-blue transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Updating Password...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Update Password</span>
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
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
