"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import type { Order } from "@/types/order"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { OrderStatusBadge } from "@/components/OrderStatusBadge"

export default function OrdersPage() {
  const { user, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (!user) {
        setLoading(false)
        return
      }
      try {
        const res = await fetch(`/api/orders?userId=${encodeURIComponent(user.id)}`)
        const data = await res.json()
        setOrders(data.orders || [])
      } finally {
        setLoading(false)
      }
    }
    if (isAuthenticated) load()
  }, [isAuthenticated, user])

  if (!isAuthenticated) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="text-gray-600">Please sign in to view your orders.</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Your Orders</h1>
      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-600">You have no orders yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {orders.map((o) => (
            <Card key={o.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base font-semibold">#{o.orderNumber}</CardTitle>
                <OrderStatusBadge status={o.status} />
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm text-gray-700">
                  Placed on {new Date(o.createdAt).toLocaleDateString()} • {o.items.length} items
                </div>
                <div className="text-sm font-semibold">Total: ₹{o.total.toFixed(2)}</div>
                <Link href={`/orders/${o.id}`} className="text-sm text-blue-600 hover:underline">
                  View details
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
