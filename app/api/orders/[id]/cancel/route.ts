import { NextResponse } from "next/server"
import { getOrder, updateOrderStatus } from "@/lib/order-service"

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const { reason, userId } = await req.json()
    const order = await getOrder(params.id)
    if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 })

    // Only allow cancel if not shipped or delivered
    if (["Shipped", "Delivered", "Canceled", "Refunded"].includes(order.status)) {
      return NextResponse.json({ error: "Order cannot be canceled at this stage" }, { status: 400 })
    }

    const updated = await updateOrderStatus({
      id: order.id,
      newStatus: "Canceled",
      changedBy: userId ? "user" : "system",
      reason: reason || "User requested cancellation",
    })

    return NextResponse.json({ success: true, order: updated })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to cancel order" }, { status: 500 })
  }
}
