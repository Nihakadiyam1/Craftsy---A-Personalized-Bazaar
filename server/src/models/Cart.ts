import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface ICart extends Document {
  userId: Types.ObjectId
  items: Array<{
    productId: Types.ObjectId
    quantity: number
    customization?: Record<string, string>
    addedAt: Date
  }>
  lastModified: Date
  createdAt: Date
  updatedAt: Date
}

const CartSchema = new Schema<ICart>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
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
        customization: Schema.Types.Mixed,
        addedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    lastModified: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true },
)

// TTL index - auto delete carts after 30 days of inactivity
CartSchema.index({ lastModified: 1 }, { expireAfterSeconds: 2592000 })

export default mongoose.model<ICart>("Cart", CartSchema)
