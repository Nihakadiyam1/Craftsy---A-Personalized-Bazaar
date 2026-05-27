"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, Shield, Lock, User, ArrowLeft, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [loginMethod, setLoginMethod] = useState<"email" | "username">("email")
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    rememberMe: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showTwoFA, setShowTwoFA] = useState(false)
  const [twoFACode, setTwoFACode] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simulate 2FA requirement
    if (!showTwoFA) {
      setShowTwoFA(true)
      setIsLoading(false)
      return
    }

    setIsLoading(false)
    // Handle successful login
  }

  const handleTwoFASubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    // Handle 2FA verification
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.05)_25%,rgba(59,130,246,0.05)_50%,transparent_50%,transparent_75%,rgba(59,130,246,0.05)_75%)] bg-[length:20px_20px]"></div>

      {/* Security Badge */}
      <div className="absolute top-6 right-6 hidden md:flex items-center space-x-2 bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-full px-4 py-2">
        <Shield className="w-4 h-4 text-blue-400" />
        <span className="text-sm text-slate-300 font-medium">Secure Admin Access</span>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg border border-blue-400/20">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Craftsy</h1>
              <p className="text-xs text-slate-400 font-medium">Admin Panel</p>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-2 mb-4">
            <Lock className="w-5 h-5 text-blue-400" />
            <h2 className="text-2xl font-bold text-white">Administrator Login</h2>
          </div>
          <p className="text-slate-400">Secure access for verified platform administrators</p>
        </div>

        {/* Login Form */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-slate-700/50">
          {!showTwoFA ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Login Method Toggle */}
              <div className="flex bg-slate-700/50 rounded-2xl p-1 border border-slate-600/50">
                <button
                  type="button"
                  onClick={() => setLoginMethod("email")}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                    loginMethod === "email"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                      : "text-slate-300 hover:text-white hover:bg-slate-600/50"
                  }`}
                >
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLoginMethod("username")}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                    loginMethod === "username"
                      ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg"
                      : "text-slate-300 hover:text-white hover:bg-slate-600/50"
                  }`}
                >
                  <span>Username</span>
                </button>
              </div>

              {/* Email/Username Input */}
              <div className="space-y-2">
                <Label htmlFor="login-input" className="text-slate-200 font-medium">
                  {loginMethod === "email" ? "Admin Email" : "Admin Username"}
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <Input
                    id="login-input"
                    type={loginMethod === "email" ? "email" : "text"}
                    placeholder={loginMethod === "email" ? "admin@craftsy.in" : "admin_username"}
                    value={loginMethod === "email" ? formData.email : formData.username}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [loginMethod]: e.target.value,
                      }))
                    }
                    className="h-12 pl-10 bg-slate-700/50 border-slate-600 focus:border-blue-500 focus:ring-blue-500/20 rounded-xl text-white placeholder-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-200 font-medium">
                  Admin Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your secure password"
                    value={formData.password}
                    onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                    className="h-12 pl-10 pr-12 bg-slate-700/50 border-slate-600 focus:border-blue-500 focus:ring-blue-500/20 rounded-xl text-white placeholder-slate-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember-me"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, rememberMe: checked as boolean }))}
                    className="border-slate-600 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                  />
                  <Label htmlFor="remember-me" className="text-sm text-slate-300">
                    Remember me
                  </Label>
                </div>
                <Link
                  href="/admin/forgot-password"
                  className="text-sm text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>Log In as Admin</span>
                  </div>
                )}
              </Button>
            </form>
          ) : (
            /* 2FA Form */
            <form onSubmit={handleTwoFASubmit} className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Two-Factor Authentication</h3>
                <p className="text-slate-400 text-sm">Enter the 6-digit code from your authenticator app</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="twofa-code" className="text-slate-200 font-medium">
                  Authentication Code
                </Label>
                <Input
                  id="twofa-code"
                  type="text"
                  placeholder="000000"
                  value={twoFACode}
                  onChange={(e) => setTwoFACode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="h-12 text-center text-2xl font-mono bg-slate-700/50 border-slate-600 focus:border-blue-500 focus:ring-blue-500/20 rounded-xl text-white placeholder-slate-400 tracking-widest"
                  maxLength={6}
                  required
                />
              </div>

              <div className="flex space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowTwoFA(false)}
                  className="flex-1 h-12 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white bg-transparent"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading || twoFACode.length !== 6}
                  className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    "Verify"
                  )}
                </Button>
              </div>
            </form>
          )}

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-amber-400 font-medium text-sm">Security Notice</h4>
                <p className="text-amber-300/80 text-xs mt-1">
                  Admin access is monitored and logged. Unauthorized access attempts will be reported.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="text-center mt-6 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-slate-400 hover:text-slate-200 font-medium transition-colors duration-200 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Craftsy Home</span>
            </Link>

            <div className="text-xs text-slate-500">
              Need help? Contact{" "}
              <Link href="mailto:admin-support@craftsy.in" className="text-blue-400 hover:text-blue-300">
                admin-support@craftsy.in
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Security Badge */}
        <div className="text-center mt-6">
          <div className="inline-flex items-center space-x-2 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-full px-4 py-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-slate-400">Secure Connection</span>
          </div>
        </div>
      </div>
    </div>
  )
}
