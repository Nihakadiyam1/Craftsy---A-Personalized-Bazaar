import { NextResponse } from "next/server"
import { updateOrderStatus, getOrder } from "@/lib/order-service"

// Stubbed payment webhook. In production, verify provider signature.
export async function POST(req: Request) {
  try {
    const { event, provider, orderId } = await req.json()
    if (!orderId) return NextResponse.json({ error: "Missing orderId" }, { status: 400 })
    const order = await getOrder(orderId)
    if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 })

    if (event === "payment_succeeded") {
      await updateOrderStatus({
        id: orderId,
        newStatus: "Confirmed",
        changedBy: "system",
        reason: `${provider} webhook`,
      })
      return NextResponse.json({ ok: true })
    }
    if (event === "payment_failed") {
      await updateOrderStatus({
        id: orderId,
        newStatus: "PendingPayment",
        changedBy: "system",
        reason: `${provider} payment failed`,
      })
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ ok: true, ignored: true })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to handle webhook" }, { status: 500 })
  }
}
