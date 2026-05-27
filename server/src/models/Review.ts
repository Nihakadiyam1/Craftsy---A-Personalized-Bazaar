import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface IReview extends Document {
  productId: Types.ObjectId
  artisanId: Types.ObjectId
  customerId: Types.ObjectId
  rating: number
  title: string
  content: string
  images?: string[]
  customizationDetails?: Record<string, string>
  helpful: number
  unhelpful: number
  status: "pending" | "approved" | "rejected"
  rejectionReason?: string
  createdAt: Date
  updatedAt: Date
}

const ReviewSchema = new Schema<IReview>(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    artisanId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    title: {
      type: String,
      required: true,
      maxlength: 100,
    },
    content: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    images: [String],
    customizationDetails: Schema.Types.Mixed,
    helpful: {
      type: Number,
      default: 0,
    },
    unhelpful: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    rejectionReason: String,
  },
  { timestamps: true },
)

ReviewSchema.index({ productId: 1 })
ReviewSchema.index({ artisanId: 1 })
ReviewSchema.index({ customerId: 1 })
ReviewSchema.index({ status: 1 })
ReviewSchema.index({ rating: -1 })

export default mongoose.model<IReview>("Review", ReviewSchema)
