"use client"

import type { StatusChange } from "@/types/order"
import { cn } from "@/lib/utils"

export default function OrderTimeline({ history }: { history: StatusChange[] }) {
  const sorted = [...history].sort((a, b) => (a.timestamp > b.timestamp ? 1 : -1))
  return (
    <ol className="relative border-s border-gray-200 ps-4">
      {sorted.map((h, idx) => (
        <li key={`${h.timestamp}-${idx}`} className="mb-6 ms-4">
          <div
            className={cn(
              "absolute -start-1.5 mt-1.5 h-3 w-3 rounded-full border",
              h.status === "Canceled"
                ? "bg-red-500 border-red-700"
                : h.status === "Shipped"
                  ? "bg-indigo-500 border-indigo-700"
                  : h.status === "Delivered"
                    ? "bg-green-500 border-green-700"
                    : "bg-gray-400 border-gray-600",
            )}
          />
          <time className="mb-1 block text-xs text-gray-500">{new Date(h.timestamp).toLocaleString()}</time>
          <h3 className="text-sm font-semibold text-gray-900">{h.status}</h3>
          {h.reason && <p className="text-sm text-gray-600">{h.reason}</p>}
          <p className="mt-1 text-xs text-gray-400">by {h.changedBy}</p>
        </li>
      ))}
    </ol>
  )
}
