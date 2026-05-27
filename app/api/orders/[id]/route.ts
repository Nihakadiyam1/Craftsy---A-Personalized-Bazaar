import { NextResponse } from "next/server"
import { getOrder } from "@/lib/order-service"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const order = await getOrder(params.id)
    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }
    return NextResponse.json(order)
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to get order" }, { status: 500 })
  }
}
