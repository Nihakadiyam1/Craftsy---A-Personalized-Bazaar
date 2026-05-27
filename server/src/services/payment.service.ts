import Razorpay from "razorpay"
import crypto from "crypto"

interface VerifyPaymentParams {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature: string
}

class PaymentService {
  private razorpay: Razorpay

  constructor() {
    this.razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || "",
      key_secret: process.env.RAZORPAY_KEY_SECRET || "",
    })
  }

  async createOrder(orderId: string, amount: number): Promise<any> {
    const options = {
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: orderId,
      payment_capture: 1,
    }
    return await this.razorpay.orders.create(options)
  }

  verifyPaymentSignature(params: VerifyPaymentParams): boolean {
    const shasum = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
    shasum.update(`${params.razorpay_order_id}|${params.razorpay_payment_id}`)
    return shasum.digest("hex") === params.razorpay_signature
  }

  async getPaymentDetails(paymentId: string): Promise<any> {
    return await this.razorpay.payments.fetch(paymentId)
  }

  async refundPayment(paymentId: string, amount?: number): Promise<any> {
    return await this.razorpay.payments.refund(paymentId, {
      amount: amount ? Math.round(amount * 100) : undefined,
    })
  }

  async getRefundDetails(refundId: string): Promise<any> {
    return await this.razorpay.refunds.fetch(refundId)
  }

  validateAmount(amount: number): boolean {
    return amount >= 1 && amount <= 9999999
  }
}

export const paymentService = new PaymentService()
