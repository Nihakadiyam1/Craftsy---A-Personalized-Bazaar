import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface IOrder extends Document {
  orderId: string
  customerId: Types.ObjectId
  artisanId: Types.ObjectId
  items: Array<{
    productId: Types.ObjectId
    quantity: number
    price: number
    customization?: Record<string, string>
  }>
  totalAmount: number
  tax: number
  shippingCost: number
  status: "pending" | "confirmed" | "production" | "shipped" | "delivered" | "cancelled"
  deliveryAddress: {
    street: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  paymentId?: string
  estimatedDelivery: Date
  actualDelivery?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const OrderSchema = new Schema<IOrder>(
  {
    orderId: {
      type: String,
      unique: true,
      required: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    artisanId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
        },
        customization: Schema.Types.Mixed,
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
    },
    tax: {
      type: Number,
      default: 0,
    },
    shippingCost: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "production", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    deliveryAddress: {
      street: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
    paymentId: String,
    estimatedDelivery: {
      type: Date,
      required: true,
    },
    actualDelivery: Date,
    notes: String,
  },
  { timestamps: true },
)

OrderSchema.index({ customerId: 1 })
OrderSchema.index({ artisanId: 1 })
OrderSchema.index({ status: 1 })
OrderSchema.index({ orderId: 1 })
OrderSchema.index({ createdAt: -1 })

export default mongoose.model<IOrder>("Order", OrderSchema)
