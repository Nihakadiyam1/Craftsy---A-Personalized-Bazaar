import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/AuthContext"
import { BackendAuthProvider } from "@/contexts/BackendAuthContext"
import { CartProvider } from "@/contexts/CartContext"
import { WishlistProvider } from "@/contexts/WishlistContext"
import { ReviewProvider } from "@/contexts/ReviewContext"
import NotificationSystem from "@/components/NotificationSystem"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Craftsy - Authentic Indian Handicrafts & Artisan Marketplace",
  description:
    "Discover authentic Indian handicrafts, handwoven textiles, and artisan-made products. Connect directly with skilled craftspeople and support traditional Indian art forms.",
  keywords: "Indian handicrafts, artisan marketplace, handwoven textiles, traditional crafts, authentic Indian art",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <BackendAuthProvider>
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                <ReviewProvider>
                  {children}
                  <NotificationSystem />
                </ReviewProvider>
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </BackendAuthProvider>
      </body>
    </html>
  )
}
