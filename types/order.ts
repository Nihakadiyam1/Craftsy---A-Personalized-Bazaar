export type OrderStatus =
  | "Pending"
  | "PendingPayment"
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Canceled"
  | "Refunded"

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded"

export interface OrderItem {
  productId: number
  sku?: string
  title: string
  unitPrice: number
  qty: number
  image?: string
  customization?: {
    color?: string
    size?: string
    pattern?: string
    specialRequests?: string
  }
  mediaUrls?: string[]
  artisan?: string
}

export interface Address {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  postalCode: string
  country: string
  phone: string
}

export interface StatusChange {
  status: OrderStatus
  changedBy: "system" | "user" | "admin"
  reason?: string
  timestamp: string // ISO
}

export interface ShippingInfo {
  carrier?: string
  trackingNumber?: string
  shippedAt?: string
  estimatedDelivery?: string
}

export interface PaymentInfo {
  provider: "mock" | "stripe"
  providerPaymentId?: string
  method?: string
  status: PaymentStatus
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  items: OrderItem[]
  shippingAddress: Address
  billingAddress?: Address
  billingSameAsShipping?: boolean
  subtotal: number
  shippingCost: number
  tax: number
  discounts?: { code: string; amount: number }[]
  total: number
  currency: string
  payment: PaymentInfo
  status: OrderStatus
  statusHistory: StatusChange[]
  shipping?: ShippingInfo
  createdAt: string
  updatedAt: string
}
