import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import Artisan from "../models/Artisan"
import Order from "../models/Order"
import Product from "../models/Product"
import { authenticate, type AuthRequest, authorizeArtisan } from "../middleware/auth"

const router = Router()

// Get artisan profile
router.get("/:artisanId", async (req: AuthRequest, res: Response) => {
  try {
    const artisan = await Artisan.findOne({ userId: req.params.artisanId }).populate(
      "userId",
      "name email avatar location bio languages",
    )

    if (!artisan) {
      res.status(404).json({ success: false, message: "Artisan not found" })
      return
    }

    // Get stats
    const products = await Product.countDocuments({ artisanId: artisan.userId, status: "active" })
    const orders = await Order.countDocuments({ artisanId: artisan.userId })
    const reviews = await Product.aggregate([
      { $match: { artisanId: artisan.userId } },
      { $group: { _id: null, avgRating: { $avg: "$rating" }, totalReviews: { $sum: "$reviewCount" } } },
    ])

    res.json({
      success: true,
      artisan: {
        ...artisan.toObject(),
        stats: {
          products,
          orders,
          avgRating: reviews[0]?.avgRating || 0,
          totalReviews: reviews[0]?.totalReviews || 0,
        },
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Update artisan profile
router.put(
  "/",
  authenticate,
  authorizeArtisan,
  [
    body("speciality").optional().notEmpty(),
    body("category").optional().notEmpty(),
    body("experience").optional().notEmpty(),
    body("skills").optional().isArray(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const artisan = await Artisan.findOneAndUpdate({ userId: req.userId }, req.body, { new: true })

      res.json({ success: true, message: "Profile updated", artisan })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Update bank details
router.put(
  "/bank-details",
  authenticate,
  authorizeArtisan,
  [
    body("accountNumber").notEmpty().isLength({ min: 9, max: 18 }),
    body("ifscCode")
      .notEmpty()
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/),
    body("accountHolderName").notEmpty(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const artisan = await Artisan.findOneAndUpdate({ userId: req.userId }, { bankDetails: req.body }, { new: true })

      res.json({ success: true, message: "Bank details updated", artisan })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get dashboard stats
router.get("/dashboard/stats", authenticate, authorizeArtisan, async (req: AuthRequest, res: Response) => {
  try {
    const totalOrders = await Order.countDocuments({ artisanId: req.userId })
    const completedOrders = await Order.countDocuments({ artisanId: req.userId, status: "delivered" })
    const pendingOrders = await Order.countDocuments({ artisanId: req.userId, status: "pending" })

    const totalProducts = await Product.countDocuments({ artisanId: req.userId, status: "active" })

    const revenue = await Order.aggregate([
      { $match: { artisanId: req.userId, status: "delivered" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ])

    const topProducts = await Product.find({ artisanId: req.userId, status: "active" })
      .sort({ rating: -1, reviewCount: -1 })
      .limit(5)

    res.json({
      success: true,
      stats: {
        totalOrders,
        completedOrders,
        pendingOrders,
        totalProducts,
        totalRevenue: revenue[0]?.total || 0,
        topProducts,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
