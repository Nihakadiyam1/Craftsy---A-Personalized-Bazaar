import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface IProduct extends Document {
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  artisanId: Types.ObjectId
  stock: number
  sku: string
  images: Array<{ url: string; publicId: string; alt?: string }>
  rating: number
  reviewCount: number
  featured: boolean
  status: "draft" | "active" | "inactive"
  productionTime: number
  tags: string[]
  customization?: {
    colors?: string[]
    sizes?: string[]
    patterns?: string[]
    materials?: string[]
  }
  rejectionReason?: string
  createdAt: Date
  updatedAt: Date
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Product description is required"],
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    originalPrice: {
      type: Number,
      min: [0, "Original price cannot be negative"],
    },
    category: {
      type: String,
      enum: ["Jewelry", "Textiles", "Pottery", "Woodwork", "Metalwork", "Leather", "Painting", "Stone", "Other"],
      required: true,
    },
    artisanId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    sku: {
      type: String,
      required: true,
      unique: true,
    },
    images: [
      {
        url: String,
        publicId: String,
        alt: String,
      },
    ],
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["draft", "active", "inactive"],
      default: "draft",
    },
    productionTime: {
      type: Number,
      required: true,
      description: "Days required for production",
    },
    tags: [String],
    customization: {
      colors: [String],
      sizes: [String],
      patterns: [String],
      materials: [String],
    },
    rejectionReason: String,
  },
  { timestamps: true },
)

ProductSchema.index({ artisanId: 1 })
ProductSchema.index({ category: 1 })
ProductSchema.index({ status: 1 })
ProductSchema.index({ featured: 1 })
ProductSchema.index({ rating: -1 })
ProductSchema.index({ sku: 1 })
ProductSchema.index({ tags: 1 })

export default mongoose.model<IProduct>("Product", ProductSchema)
