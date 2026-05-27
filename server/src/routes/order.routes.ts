import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import Order from "../models/Order"
import Product from "../models/Product"
import Cart from "../models/Cart"
import { authenticate, type AuthRequest, authorizeCustomer } from "../middleware/auth"

const router = Router()

// Create order from cart
router.post(
  "/",
  authenticate,
  authorizeCustomer,
  [body("deliveryAddress").notEmpty(), body("items").isArray()],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { items, deliveryAddress } = req.body

      // Validate items and calculate total
      let totalAmount = 0
      let artisanId = null

      for (const item of items) {
        const product = await Product.findById(item.productId)
        if (!product) {
          res.status(404).json({ success: false, message: `Product ${item.productId} not found` })
          return
        }

        if (product.stock < item.quantity) {
          res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` })
          return
        }

        totalAmount += product.price * item.quantity
        artisanId = product.artisanId
      }

      const orderId = `ORD-${Date.now()}`
      const estimatedDelivery = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 14 days

      const order = await Order.create({
        orderId,
        customerId: req.userId,
        artisanId,
        items: items.map((item: any) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          customization: item.customization,
        })),
        totalAmount,
        deliveryAddress,
        estimatedDelivery,
      })

      // Clear cart
      await Cart.findOneAndUpdate({ userId: req.userId }, { items: [] })

      // Update product stock
      for (const item of items) {
        await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.quantity } })
      }

      res.status(201).json({ success: true, message: "Order created", order })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get customer orders
router.get("/customer/orders", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({ customerId: req.userId })
      .populate("items.productId", "name images")
      .sort({ createdAt: -1 })

    res.json({ success: true, orders })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Get artisan orders
router.get("/artisan/orders", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({ artisanId: req.userId })
      .populate("customerId", "name email phone")
      .populate("items.productId", "name")
      .sort({ createdAt: -1 })

    res.json({ success: true, orders })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Get order by ID
router.get("/:orderId", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId })
      .populate("customerId", "name email phone")
      .populate("artisanId", "name")
      .populate("items.productId")

    if (!order) {
      res.status(404).json({ success: false, message: "Order not found" })
      return
    }

    res.json({ success: true, order })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Update order status
router.put("/:orderId/status", authenticate, [body("status").notEmpty()], async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body

    const order = await Order.findOne({ orderId: req.params.orderId })
    if (!order) {
      res.status(404).json({ success: false, message: "Order not found" })
      return
    }

    order.status = status
    if (status === "delivered") {
      order.actualDelivery = new Date()
    }

    await order.save()

    res.json({ success: true, message: "Order status updated", order })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Cancel order
router.post("/:orderId/cancel", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId })

    if (!order) {
      res.status(404).json({ success: false, message: "Order not found" })
      return
    }

    if (order.customerId.toString() !== req.userId) {
      res.status(403).json({ success: false, message: "Unauthorized" })
      return
    }

    if (order.status !== "pending" && order.status !== "confirmed") {
      res.status(400).json({ success: false, message: "Order cannot be cancelled" })
      return
    }

    order.status = "cancelled"
    await order.save()

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: item.quantity } })
    }

    res.json({ success: true, message: "Order cancelled", order })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
