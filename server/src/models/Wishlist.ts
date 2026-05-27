import mongoose, { Schema, type Document, type Types } from "mongoose"

export interface IWishlist extends Document {
  userId: Types.ObjectId
  items: Array<{
    productId: Types.ObjectId
    addedAt: Date
  }>
  createdAt: Date
  updatedAt: Date
}

const WishlistSchema = new Schema<IWishlist>(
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
        addedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true },
)

WishlistSchema.index({ userId: 1 })

export default mongoose.model<IWishlist>("Wishlist", WishlistSchema)
