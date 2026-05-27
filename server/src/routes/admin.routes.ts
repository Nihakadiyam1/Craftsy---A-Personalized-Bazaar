import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import User from "../models/User"
import Product from "../models/Product"
import Review from "../models/Review"
import Order from "../models/Order"
import Artisan from "../models/Artisan"
import { authenticate, type AuthRequest, authorizeAdmin } from "../middleware/auth"

const router = Router()

// Get platform overview
router.get("/analytics/overview", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalArtisans = await User.countDocuments({ userType: "artisan" })
    const totalCustomers = await User.countDocuments({ userType: "customer" })
    const totalProducts = await Product.countDocuments({ status: "active" })
    const totalOrders = await Order.countDocuments()
    const totalRevenue = await Order.aggregate([{ $group: { _id: null, total: { $sum: "$totalAmount" } } }])

    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(10)
    const topArtisans = await Artisan.find().sort({ rating: -1 }).limit(5)

    res.json({
      success: true,
      analytics: {
        users: {
          total: totalUsers,
          artisans: totalArtisans,
          customers: totalCustomers,
        },
        products: totalProducts,
        orders: totalOrders,
        revenue: totalRevenue[0]?.total || 0,
        recentOrders: recentOrders.length,
        topArtisans: topArtisans.length,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Get all users
router.get("/users", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { userType, suspended, page = 1, limit = 20 } = req.query

    const pageNum = Number(page)
    const limitNum = Number(limit)
    const skip = (pageNum - 1) * limitNum

    const filter: any = {}
    if (userType) filter.userType = userType
    if (suspended === "true") filter.suspended = true

    const users = await User.find(filter).select("-password").skip(skip).limit(limitNum).sort({ createdAt: -1 })

    const total = await User.countDocuments(filter)

    res.json({
      success: true,
      users,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Suspend user
router.put(
  "/:userId/suspend",
  authenticate,
  authorizeAdmin,
  [body("reason").notEmpty()],
  async (req: AuthRequest, res: Response) => {
    try {
      const { reason } = req.body

      const user = await User.findByIdAndUpdate(
        req.params.userId,
        {
          suspended: true,
          suspensionReason: reason,
          suspendedAt: new Date(),
        },
        { new: true },
      ).select("-password")

      res.json({ success: true, message: "User suspended", user })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Unsuspend user
router.put("/:userId/unsuspend", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.userId,
      {
        suspended: false,
        suspensionReason: undefined,
        suspendedAt: undefined,
      },
      { new: true },
    ).select("-password")

    res.json({ success: true, message: "User unsuspended", user })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Get pending products for moderation
router.get("/products/pending", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 20 } = req.query

    const pageNum = Number(page)
    const limitNum = Number(limit)
    const skip = (pageNum - 1) * limitNum

    const products = await Product.find({ status: "draft" })
      .populate("artisanId", "name email")
      .skip(skip)
      .limit(limitNum)
      .sort({ createdAt: -1 })

    const total = await Product.countDocuments({ status: "draft" })

    res.json({
      success: true,
      products,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Moderate product
router.put(
  "/products/:productId/moderate",
  authenticate,
  authorizeAdmin,
  [body("action").isIn(["approve", "reject"]), body("reason").optional()],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { action, reason } = req.body

      const product = await Product.findByIdAndUpdate(
        req.params.productId,
        {
          status: action === "approve" ? "active" : "inactive",
          rejectionReason: action === "reject" ? reason : undefined,
        },
        { new: true },
      )

      res.json({ success: true, message: `Product ${action}ed`, product })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get pending reviews for moderation
router.get("/reviews/pending", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 20 } = req.query

    const pageNum = Number(page)
    const limitNum = Number(limit)
    const skip = (pageNum - 1) * limitNum

    const reviews = await Review.find({ status: "pending" })
      .populate("customerId", "name email")
      .populate("productId", "name")
      .skip(skip)
      .limit(limitNum)
      .sort({ createdAt: -1 })

    const total = await Review.countDocuments({ status: "pending" })

    res.json({
      success: true,
      reviews,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Moderate review
router.put(
  "/reviews/:reviewId/moderate",
  authenticate,
  authorizeAdmin,
  [body("action").isIn(["approve", "reject"]), body("reason").optional()],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { action, reason } = req.body

      const review = await Review.findByIdAndUpdate(
        req.params.reviewId,
        {
          status: action === "approve" ? "approved" : "rejected",
          rejectionReason: action === "reject" ? reason : undefined,
        },
        { new: true },
      )

      res.json({ success: true, message: `Review ${action}ed`, review })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get order analytics
router.get("/analytics/orders", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const totalOrders = await Order.countDocuments()
    const pendingOrders = await Order.countDocuments({ status: "pending" })
    const confirmedOrders = await Order.countDocuments({ status: "confirmed" })
    const deliveredOrders = await Order.countDocuments({ status: "delivered" })
    const cancelledOrders = await Order.countDocuments({ status: "cancelled" })

    const totalRevenue = await Order.aggregate([{ $group: { _id: null, total: { $sum: "$totalAmount" } } }])

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ])

    res.json({
      success: true,
      analytics: {
        total: totalOrders,
        pending: pendingOrders,
        confirmed: confirmedOrders,
        delivered: deliveredOrders,
        cancelled: cancelledOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        byStatus: ordersByStatus,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Get artisan analytics
router.get("/analytics/artisans", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const totalArtisans = await Artisan.countDocuments()
    const approvedArtisans = await Artisan.countDocuments({ isApproved: true })
    const pendingArtisans = await Artisan.countDocuments({ isApproved: false })

    const topArtisans = await Artisan.find().sort({ rating: -1, completedOrders: -1 }).limit(10)

    const averageRating = await Artisan.aggregate([{ $group: { _id: null, avgRating: { $avg: "$rating" } } }])

    res.json({
      success: true,
      analytics: {
        total: totalArtisans,
        approved: approvedArtisans,
        pending: pendingArtisans,
        averageRating: averageRating[0]?.avgRating || 0,
        topArtisans,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Approve artisan
router.put("/:artisanId/approve", authenticate, authorizeAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const artisan = await Artisan.findByIdAndUpdate(req.params.artisanId, { isApproved: true }, { new: true })

    res.json({ success: true, message: "Artisan approved", artisan })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Reject artisan
router.put(
  "/:artisanId/reject",
  authenticate,
  authorizeAdmin,
  [body("reason").notEmpty()],
  async (req: AuthRequest, res: Response) => {
    try {
      const { reason } = req.body

      const artisan = await Artisan.findByIdAndUpdate(req.params.artisanId, { isApproved: false }, { new: true })

      res.json({ success: true, message: "Artisan rejected", artisan })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

export default router
