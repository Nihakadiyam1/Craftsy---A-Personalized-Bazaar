import { NextResponse } from "next/server"
import { attachShipping, updateOrderStatus, getOrder } from "@/lib/order-service"

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const { carrier, trackingNumber, estimatedDelivery } = await req.json()
    const order = await getOrder(params.id)
    if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 })

    await attachShipping({
      id: params.id,
      shipping: {
        carrier,
        trackingNumber,
        shippedAt: new Date().toISOString(),
        estimatedDelivery,
      },
    })

    const updated = await updateOrderStatus({ id: params.id, newStatus: "Shipped", changedBy: "admin" })
    return NextResponse.json({ success: true, order: updated })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to mark as shipped" }, { status: 500 })
  }
}
