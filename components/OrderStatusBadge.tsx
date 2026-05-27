"use client"

import { Badge } from "@/components/ui/badge"
import type { OrderStatus } from "@/types/order"

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, string> = {
    Pending: "bg-gray-100 text-gray-700",
    PendingPayment: "bg-yellow-100 text-yellow-800",
    Confirmed: "bg-emerald-100 text-emerald-800",
    Processing: "bg-blue-100 text-blue-800",
    Shipped: "bg-indigo-100 text-indigo-800",
    Delivered: "bg-green-100 text-green-800",
    Canceled: "bg-red-100 text-red-800",
    Refunded: "bg-purple-100 text-purple-800",
  }
  return <Badge className={`${map[status]} font-medium`}>{status}</Badge>
}
