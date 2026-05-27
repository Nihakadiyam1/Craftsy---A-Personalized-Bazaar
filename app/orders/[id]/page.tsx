"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import type { Order } from "@/types/order"
import { OrderStatusBadge } from "@/components/OrderStatusBadge"
import OrderTimeline from "@/components/OrderTimeline"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { toast } from "@/hooks/use-toast"

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params?.id as string
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [canceling, setCanceling] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/orders/${orderId}`)
        if (!res.ok) return
        const data = await res.json()
        setOrder(data)
      } finally {
        setLoading(false)
      }
    }
    if (orderId) load()
  }, [orderId])

  async function cancelOrder() {
    try {
      setCanceling(true)
      const res = await fetch(`/api/orders/${orderId}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: "User requested", userId: "self" }),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error || "Failed to cancel")
      }
      setOrder(data.order)
      toast({ title: "Order canceled", description: `Order #${data.order.orderNumber} has been canceled.` })
    } catch (e: any) {
      toast({ title: "Unable to cancel", description: e.message, variant: "destructive" })
    } finally {
      setCanceling(false)
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="text-gray-600">Loading...</p>
      </main>
    )
  }

  if (!order) {
    return (
      <main className="mx-auto max-w-5xl p-6">
        <p className="text-gray-600">Order not found.</p>
      </main>
    )
  }

  const canCancel = !["Shipped", "Delivered", "Canceled", "Refunded"].includes(order.status)

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
          <p className="text-sm text-gray-600">Placed on {new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-3">
          <OrderStatusBadge status={order.status} />
          {canCancel && (
            <Button variant="ghost" onClick={cancelOrder} disabled={canceling}>
              {canceling ? "Canceling..." : "Cancel Order"}
            </Button>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Status Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <OrderTimeline history={order.statusHistory} />
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {order.items.map((i, idx) => (
              <div key={`${i.productId}-${idx}`} className="flex items-center gap-3">
                <img
                  src={i.image || "/placeholder.svg?height=64&width=64&query=product-thumbnail"}
                  alt={i.title}
                  className="h-16 w-16 rounded object-cover"
                />
                <div className="flex-1">
                  <div className="font-medium">{i.title}</div>
                  <div className="text-sm text-gray-500">Qty: {i.qty}</div>
                  {i.customization?.color && (
                    <div className="text-xs text-gray-500">Color: {i.customization.color}</div>
                  )}
                  {i.customization?.size && <div className="text-xs text-gray-500">Size: {i.customization.size}</div>}
                </div>
                <div className="text-sm font-semibold">₹{(i.unitPrice * i.qty).toFixed(2)}</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">₹{order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">₹{order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">
                  {order.shippingCost === 0 ? "Free" : `₹${order.shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="h-px bg-gray-200" />
              <div className="flex justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">₹{order.total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <div className="font-medium">{order.shippingAddress.name}</div>
              <div className="text-gray-700">{order.shippingAddress.line1}</div>
              {order.shippingAddress.line2 && <div className="text-gray-700">{order.shippingAddress.line2}</div>}
              <div className="text-gray-700">
                {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
              </div>
              <div className="text-gray-700">{order.shippingAddress.country}</div>
              <div className="text-gray-500 mt-1">Phone: {order.shippingAddress.phone}</div>
              {order.shipping?.trackingNumber && (
                <div className="mt-3">
                  <div className="text-gray-700">Carrier: {order.shipping.carrier}</div>
                  <div className="text-gray-700">Tracking: {order.shipping.trackingNumber}</div>
                  {order.shipping.estimatedDelivery && (
                    <div className="text-gray-700">
                      ETA: {new Date(order.shipping.estimatedDelivery).toLocaleDateString()}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
