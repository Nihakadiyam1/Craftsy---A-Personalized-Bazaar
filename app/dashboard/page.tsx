"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useBackendAuth } from "@/contexts/BackendAuthContext"
import Navigation from "@/components/Navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, ShoppingBag, Heart, TrendingUp, Settings, Plus, BarChart3 } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import Link from "next/link"

export default function DashboardPage() {
  const router = useRouter()
  const { user, isLoading, isAuthenticated } = useBackendAuth()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/signin")
    }
  }, [isLoading, isAuthenticated, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Here's what's happening with your account</p>
        </div>

        {/* Role-specific Dashboard */}
        {user.role === "seller" ? (
          <>
            {/* Seller Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-blue-600">12</div>
                    <Package className="h-8 w-8 text-blue-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">+2 from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Sales</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-green-600">₹45,231</div>
                    <TrendingUp className="h-8 w-8 text-green-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">+12% from last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-purple-600">28</div>
                    <ShoppingBag className="h-8 w-8 text-purple-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">5 pending</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Avg Rating</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-amber-600">4.8</div>
                    <BarChart3 className="h-8 w-8 text-amber-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">From 45 reviews</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your store</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/seller/products/new">
                  <Button className="w-full bg-transparent" variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Product
                  </Button>
                </Link>
                <Link href="/seller/products">
                  <Button className="w-full bg-transparent" variant="outline">
                    <Package className="mr-2 h-4 w-4" />
                    Manage Products
                  </Button>
                </Link>
                <Link href="/seller/orders">
                  <Button className="w-full bg-transparent" variant="outline">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    View Orders
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            {/* Customer Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-blue-600">8</div>
                    <ShoppingBag className="h-8 w-8 text-blue-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">2 in progress</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Wishlist Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-pink-600">15</div>
                    <Heart className="h-8 w-8 text-pink-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">3 on sale</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Spent</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-green-600">₹12,450</div>
                    <TrendingUp className="h-8 w-8 text-green-200" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">This year</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Explore and shop</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link href="/browse">
                  <Button className="w-full bg-transparent" variant="outline">
                    <Package className="mr-2 h-4 w-4" />
                    Browse Products
                  </Button>
                </Link>
                <Link href="/orders">
                  <Button className="w-full bg-transparent" variant="outline">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    My Orders
                  </Button>
                </Link>
                <Link href="/wishlist">
                  <Button className="w-full bg-transparent" variant="outline">
                    <Heart className="mr-2 h-4 w-4" />
                    My Wishlist
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </>
        )}

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Account Settings</CardTitle>
            <CardDescription>Manage your profile and preferences</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/profile">
              <Button className="w-full bg-transparent" variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>
            </Link>
            <Link href="/settings">
              <Button className="w-full bg-transparent" variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Account Settings
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
