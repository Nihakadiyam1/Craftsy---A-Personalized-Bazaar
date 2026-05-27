import { NextResponse } from "next/server"
import { listAllOrders } from "@/lib/order-service"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const offset = Number(searchParams.get("offset") || "0")
  const limit = Number(searchParams.get("limit") || "50")
  try {
    const { total, orders } = await listAllOrders(offset, limit)
    return NextResponse.json({ total, orders })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Failed to list orders" }, { status: 500 })
  }
}
