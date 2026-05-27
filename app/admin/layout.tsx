import type React from "react"
import type { Metadata } from "next"
import AdminLayout from "@/components/AdminLayout"

export const metadata: Metadata = {
  title: "Admin Panel - Craftsy",
  description: "Secure administrator access for Craftsy platform management",
  robots: "noindex, nofollow",
}

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AdminLayout>
      <div className="min-h-screen bg-slate-900">{children}</div>
    </AdminLayout>
  )
}
