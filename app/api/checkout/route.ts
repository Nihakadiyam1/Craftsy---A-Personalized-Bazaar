import { NextResponse } from "next/server"
import { generateOrderId, generateOrderNumber, saveOrder } from "@/lib/order-service"
import type { Address, Order, OrderItem } from "@/types/order"

// Request body types sent from the client
interface CheckoutRequest {
  userId: string
  items: (OrderItem & { productId: number })[]
  shippingAddress: Address
  billingAddress?: Address
  billingSameAsShipping?: boolean
  currency?: string
  pricing: {
    subtotal: number
    tax: number
    shippingCost: number
    total: number
  }
  paymentMethod?: string // "card", "upi", "cod" (demo)
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CheckoutRequest

    // Basic validations
    if (!body.userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 })
    }
    if (!body.items || body.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 })
    }
    if (!body.shippingAddress?.name || !body.shippingAddress?.line1 || !body.shippingAddress?.city) {
      return NextResponse.json({ error: "Invalid shipping address" }, { status: 400 })
    }

    // For demo we trust pricing from client (in production: recalculate on server)
    const now = new Date()
    const order: Order = {
      id: generateOrderId(),
      orderNumber: generateOrderNumber(now),
      userId: body.userId,
      items: body.items.map((i) => ({
        productId: i.productId,
        sku: i.sku,
        title: i.title,
        unitPrice: i.unitPrice,
        qty: i.qty,
        image: i.image,
        customization: i.customization,
        mediaUrls: i.mediaUrls,
        artisan: i.artisan,
      })),
      shippingAddress: body.shippingAddress,
      billingAddress: body.billingSameAsShipping ? body.shippingAddress : body.billingAddress,
      billingSameAsShipping: !!body.billingSameAsShipping,
      subtotal: body.pricing.subtotal,
      tax: body.pricing.tax,
      shippingCost: body.pricing.shippingCost,
      discounts: [],
      total: body.pricing.total,
      currency: body.currency || "INR",
      payment: {
        provider: "mock", // in real case: "stripe"
        status: "paid", // simulate successful payment; see webhook endpoint for real providers
        method: body.paymentMethod || "card",
        providerPaymentId: undefined,
      },
      status: "Confirmed", // because we simulated a paid order
      statusHistory: [
        { status: "Pending", changedBy: "system", timestamp: now.toISOString() },
        { status: "Confirmed", changedBy: "system", timestamp: now.toISOString() },
      ],
      shipping: {},
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    }

    await saveOrder(order)

    return NextResponse.json(
      {
        success: true,
        orderId: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
      },
      { status: 201 },
    )
  } catch (err) {
    console.error("Checkout error", err)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}
