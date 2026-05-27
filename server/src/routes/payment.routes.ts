import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import Order from "../models/Order"
import User from "../models/User"
import { authenticate, type AuthRequest } from "../middleware/auth"
import { paymentService } from "../services/payment.service"
import { emailService } from "../services/email.service"

const router = Router()

// Create payment order
router.post(
  "/create-order",
  authenticate,
  [body("orderId").notEmpty(), body("amount").isFloat({ min: 1 })],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
      }

      const { orderId, amount } = req.body

      // Validate amount
      if (!paymentService.validateAmount(amount)) {
        return res.status(400).json({ success: false, message: "Invalid amount" })
      }

      // Find order
      const order = await Order.findOne({ orderId })
      if (!order) {
        return res.status(404).json({ success: false, message: "Order not found" })
      }

      // Create Razorpay order
      const razorpayOrder = await paymentService.createOrder(orderId, amount)

      return res.json({
        success: true,
        message: "Payment order created",
        order: {
          id: razorpayOrder.id,
          amount: razorpayOrder.amount,
          currency: razorpayOrder.currency,
          amount_paid: razorpayOrder.amount_paid,
          status: razorpayOrder.status,
        },
      })
    } catch (error) {
      return res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Verify payment
router.post(
  "/verify-payment",
  authenticate,
  [
    body("razorpay_order_id").notEmpty(),
    body("razorpay_payment_id").notEmpty(),
    body("razorpay_signature").notEmpty(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
      }

      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body

      // Verify signature
      const isValid = paymentService.verifyPaymentSignature({
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      })

      if (!isValid) {
        return res.status(400).json({ success: false, message: "Invalid payment signature" })
      }

      // Get payment details
      const paymentDetails = await paymentService.getPaymentDetails(razorpay_payment_id)

      // Update order
      const order = await Order.findOneAndUpdate(
        { orderId: razorpay_order_id },
        { paymentId: razorpay_payment_id, status: "confirmed" },
        { new: true },
      )

      if (!order) {
        return res.status(404).json({ success: false, message: "Order not found" })
      }

      // Get user for email
      const user = await User.findById(order.customerId)

      // Send confirmation emails
      if (user) {
        await emailService.sendPaymentConfirmation(
          user.email,
          user.name,
          razorpay_payment_id,
          order.totalAmount,
          order.orderId,
          paymentDetails.method || "Online",
        )

        await emailService.sendOrderConfirmation(
          user.email,
          user.name,
          order.orderId,
          order.items.map((item: any) => ({
            name: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
          order.totalAmount,
          `${order.deliveryAddress.street}, ${order.deliveryAddress.city}, ${order.deliveryAddress.state}`,
        )
      }

      return res.json({
        success: true,
        message: "Payment verified successfully",
        order: {
          orderId: order.orderId,
          paymentId: razorpay_payment_id,
          amount: paymentDetails.amount / 100,
          status: paymentDetails.status,
        },
      })
    } catch (error) {
      return res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Refund payment
router.post(
  "/refund/:paymentId",
  authenticate,
  [body("amount").optional().isFloat({ min: 1 }), body("reason").notEmpty()],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() })
      }

      const { paymentId } = req.params
      const { amount, reason } = req.body

      // Initiate refund
      const refund = await paymentService.refundPayment(paymentId, amount)

      // Find and update order
      const order = await Order.findOneAndUpdate(
        { paymentId },
        { status: "cancelled" },
        { new: true },
      )

      if (order) {
        const user = await User.findById(order.customerId)

        if (user) {
          await emailService.sendRefundEmail(
            user.email,
            user.name,
            order.orderId,
            amount || order.totalAmount,
            reason,
          )
        }
      }

      return res.json({
        success: true,
        message: "Refund initiated successfully",
        refund: {
          id: refund.id,
          amount: refund.amount / 100,
          status: refund.status,
        },
      })
    } catch (error) {
      return res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get payment details
router.get("/:paymentId", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { paymentId } = req.params
    const payment = await paymentService.getPaymentDetails(paymentId)

    return res.json({
      success: true,
      payment: {
        id: payment.id,
        amount: payment.amount / 100,
        currency: payment.currency,
        status: payment.status,
        method: payment.method,
        created_at: payment.created_at,
      },
    })
  } catch (error) {
    return res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
