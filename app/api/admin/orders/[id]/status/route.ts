import { NextResponse } from "next/server"
import { updateOrderStatus, getOrder } from "@/lib/order-service"
import type { OrderStatus } from "@/types/order"

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const { newStatus, reason } = (await req.json()) as { newStatus: OrderStatus; reason?: string }
    if (!newStatus) return NextResponse.json({ error: "Missing newStatus" }, { status: 400 })

    const exists = await getOrder(params.id)
    if (!exists) return NextResponse.json({ error: "Not found" }, { status: 404 })

    const updated = await updateOrderStatus({ id: params.id, newStatus, changedBy: "admin", reason })
    return NextResponse.json({ success: true, order: updated })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to update status" }, { status: 500 })
  }
}
