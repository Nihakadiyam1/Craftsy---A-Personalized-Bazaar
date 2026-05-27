import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface IArtisan extends Document {
  userId: Types.ObjectId
  speciality: string
  category: string
  experience: string
  skills: string[]
  certifications?: string[]
  rating: number
  completedOrders: number
  totalEarnings: number
  bankDetails: {
    accountNumber: string
    ifscCode: string
    accountHolderName: string
  }
  isApproved: boolean
  portfolio?: string[]
  shopDescription?: string
  createdAt: Date
  updatedAt: Date
}

const ArtisanSchema = new Schema<IArtisan>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    speciality: {
      type: String,
      required: [true, "Speciality is required"],
    },
    category: {
      type: String,
      enum: ["Jewelry", "Textiles", "Pottery", "Woodwork", "Metalwork", "Leather", "Painting", "Stone", "Other"],
      required: true,
    },
    experience: {
      type: String,
      required: true,
    },
    skills: [String],
    certifications: [String],
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    completedOrders: {
      type: Number,
      default: 0,
    },
    totalEarnings: {
      type: Number,
      default: 0,
    },
    bankDetails: {
      accountNumber: {
        type: String,
        required: true,
      },
      ifscCode: {
        type: String,
        required: true,
      },
      accountHolderName: {
        type: String,
        required: true,
      },
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    portfolio: [String],
    shopDescription: String,
  },
  { timestamps: true },
)

ArtisanSchema.index({ userId: 1 })
ArtisanSchema.index({ category: 1 })
ArtisanSchema.index({ rating: -1 })
ArtisanSchema.index({ isApproved: 1 })

export default mongoose.model<IArtisan>("Artisan", ArtisanSchema)
