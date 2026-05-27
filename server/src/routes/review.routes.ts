import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import Review from "../models/Review"
import Product from "../models/Product"
import Order from "../models/Order"
import { authenticate, type AuthRequest } from "../middleware/auth"

const router = Router()

// Create review
router.post(
  "/",
  authenticate,
  [
    body("productId").notEmpty(),
    body("rating").isInt({ min: 1, max: 5 }),
    body("title").notEmpty().isLength({ max: 100 }),
    body("content").notEmpty().isLength({ max: 1000 }),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { productId, rating, title, content, images, customizationDetails } = req.body

      // Verify customer purchased the product
      const order = await Order.findOne({
        customerId: req.userId,
        "items.productId": productId,
        status: "delivered",
      })

      if (!order) {
        res.status(400).json({ success: false, message: "You must purchase this product to review" })
        return
      }

      const product = await Product.findById(productId)
      if (!product) {
        res.status(404).json({ success: false, message: "Product not found" })
        return
      }

      const review = await Review.create({
        productId,
        customerId: req.userId,
        artisanId: product.artisanId,
        rating,
        title,
        content,
        images,
        customizationDetails,
      })

      // Update product rating
      const reviews = await Review.find({ productId, status: "approved" })
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length + 1)
      await Product.findByIdAndUpdate(productId, {
        rating: avgRating,
        reviewCount: reviews.length + 1,
      })

      res.status(201).json({ success: true, message: "Review created", review })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get product reviews
router.get("/product/:productId", async (req: AuthRequest, res: Response) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId, status: "approved" })
      .populate("customerId", "name avatar")
      .sort({ createdAt: -1 })

    res.json({ success: true, reviews })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Mark helpful
router.post("/:reviewId/helpful", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.reviewId, { $inc: { helpful: 1 } }, { new: true })

    res.json({ success: true, review })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
