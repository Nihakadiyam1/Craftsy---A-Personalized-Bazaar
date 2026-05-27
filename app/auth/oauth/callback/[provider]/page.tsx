"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { CheckCircle, XCircle, Loader2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/AuthContext"

interface PageProps {
  params: {
    provider: "google" | "facebook"
  }
}

export default function OAuthCallbackPage({ params }: PageProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { handleOAuthCallback } = useAuth()

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
  const [error, setError] = useState("")
  const [retryCount, setRetryCount] = useState(0)

  const { provider } = params
  const code = searchParams.get("code")
  const state = searchParams.get("state")
  const errorParam = searchParams.get("error")

  useEffect(() => {
    const processCallback = async () => {
      // Check for OAuth errors
      if (errorParam) {
        setStatus("error")
        setError(
          errorParam === "access_denied"
            ? "You cancelled the authorization process"
            : "Authorization failed. Please try again.",
        )
        return
      }

      // Check for required parameters
      if (!code || !state) {
        setStatus("error")
        setError("Missing required parameters. Please try signing in again.")
        return
      }

      try {
        setStatus("loading")
        const result = await handleOAuthCallback(provider, code, state)

        if (result.success) {
          setStatus("success")
          // Redirect to dashboard after a short delay
          setTimeout(() => {
            router.push("/dashboard")
          }, 2000)
        } else {
          setStatus("error")
          setError(result.error || "Authentication failed")
        }
      } catch (error) {
        console.error("OAuth callback error:", error)
        setStatus("error")
        setError("An unexpected error occurred during authentication")
      }
    }

    processCallback()
  }, [provider, code, state, errorParam, handleOAuthCallback, router])

  const handleRetry = () => {
    if (retryCount < 3) {
      setRetryCount((prev) => prev + 1)
      setStatus("loading")
      setError("")

      // Retry the callback process
      setTimeout(() => {
        if (code && state) {
          handleOAuthCallback(provider, code, state).then((result) => {
            if (result.success) {
              setStatus("success")
              setTimeout(() => router.push("/dashboard"), 2000)
            } else {
              setStatus("error")
              setError(result.error || "Authentication failed")
            }
          })
        }
      }, 1000)
    }
  }

  const getProviderName = () => {
    return provider.charAt(0).toUpperCase() + provider.slice(1)
  }

  const getProviderColor = () => {
    return provider === "google" ? "text-blue-600" : "text-blue-800"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-sky-200 shadow-xl">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              {status === "loading" && (
                <div className="w-16 h-16 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                </div>
              )}
              {status === "success" && (
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              )}
              {status === "error" && (
                <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-rose-100 rounded-full flex items-center justify-center">
                  <XCircle className="w-8 h-8 text-red-600" />
                </div>
              )}
            </div>

            <CardTitle className={`text-2xl font-bold ${getProviderColor()}`}>
              {status === "loading" && `Connecting with ${getProviderName()}...`}
              {status === "success" && "Welcome to Craftsy!"}
              {status === "error" && "Authentication Failed"}
            </CardTitle>

            <CardDescription className="text-sky-600">
              {status === "loading" && "Please wait while we complete your sign-in process"}
              {status === "success" && "You've successfully signed in. Redirecting to your dashboard..."}
              {status === "error" && "We encountered an issue during authentication"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {status === "loading" && (
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div
                    className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
                <p className="text-center text-sm text-blue-600">Verifying your {getProviderName()} account...</p>
              </div>
            )}

            {status === "success" && (
              <div className="text-center space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">Authentication Successful!</p>
                  <p className="text-green-600 text-sm mt-1">
                    You're now signed in with your {getProviderName()} account
                  </p>
                </div>
                <div className="flex items-center justify-center text-blue-600">
                  <span className="text-sm mr-2">Redirecting to dashboard</span>
                  <ArrowRight className="w-4 h-4 animate-pulse" />
                </div>
              </div>
            )}

            {status === "error" && (
              <div className="space-y-4">
                <Alert className="border-red-200 bg-red-50">
                  <XCircle className="w-4 h-4 text-red-600" />
                  <AlertDescription className="text-red-700">{error}</AlertDescription>
                </Alert>

                <div className="flex flex-col space-y-3">
                  {retryCount < 3 && (
                    <Button
                      onClick={handleRetry}
                      className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white"
                    >
                      Try Again ({3 - retryCount} attempts left)
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    onClick={() => router.push("/auth/signin")}
                    className="w-full border-sky-300 text-blue-700 hover:bg-sky-50 bg-transparent"
                  >
                    Back to Sign In
                  </Button>
                </div>

                <div className="text-center">
                  <p className="text-xs text-sky-600">Having trouble? Try signing in with email instead</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-xs text-sky-600">
            By continuing, you agree to Craftsy's Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}
