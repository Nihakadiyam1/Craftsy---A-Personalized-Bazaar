"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, ShoppingCart, Heart, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function BottomNavigation() {
  const pathname = usePathname()
  const [cartCount, setCartCount] = useState(3)
  const [favoritesCount, setFavoritesCount] = useState(6)
  const [wishlistCount, setWishlistCount] = useState(4)

  const navItems = [
    {
      href: "/",
      icon: Home,
      label: "Home",
      isActive: pathname === "/",
    },
    {
      href: "/browse",
      icon: Search,
      label: "Browse",
      isActive: pathname === "/browse",
    },
    {
      href: "/cart",
      icon: ShoppingCart,
      label: "Cart",
      count: cartCount,
      isActive: pathname === "/cart",
    },
    {
      href: "/favorites",
      icon: Heart,
      label: "Favorites",
      count: favoritesCount,
      isActive: pathname === "/favorites",
    },
    {
      href: "/wishlist",
      icon: Star,
      label: "Wishlist",
      count: wishlistCount,
      isActive: pathname === "/wishlist",
    },
  ]

  // Hide on admin pages
  if (pathname.startsWith("/admin")) {
    return null
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-sky-200 px-4 py-2 z-40">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center space-y-1 p-2 rounded-xl transition-all duration-300 ${
                item.isActive
                  ? "bg-gradient-to-br from-sky-100 to-blue-100 text-blue-600"
                  : "text-gray-500 hover:text-blue-600 hover:bg-sky-50"
              }`}
            >
              <div className="relative">
                <item.icon className={`w-5 h-5 ${item.isActive ? "text-blue-600" : ""}`} />
                {item.count && item.count > 0 && (
                  <Badge className="absolute -top-2 -right-2 w-4 h-4 p-0 text-xs bg-gradient-to-r from-pink-500 to-red-500 text-white border-0 flex items-center justify-center">
                    {item.count > 9 ? "9+" : item.count}
                  </Badge>
                )}
              </div>
              <span className={`text-xs font-medium ${item.isActive ? "text-blue-600" : ""}`}>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
