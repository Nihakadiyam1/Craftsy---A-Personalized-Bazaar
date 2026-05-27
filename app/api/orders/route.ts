import { NextResponse } from "next/server"
import { listUserOrders } from "@/lib/order-service"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const userId = searchParams.get("userId")
  const offset = Number(searchParams.get("offset") || "0")
  const limit = Number(searchParams.get("limit") || "20")

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 })
  }

  try {
    const { total, orders } = await listUserOrders(userId, offset, limit)
    return NextResponse.json({ total, orders })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 })
  }
}
