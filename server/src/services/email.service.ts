import nodemailer from "nodemailer"
import type { Transporter } from "nodemailer"

interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

class EmailService {
  private transporter: Transporter | null = null

  constructor() {
    this.initializeTransporter()
  }

  private initializeTransporter() {
    try {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      console.log("✅ Email service initialized")
    } catch (error) {
      console.error("❌ Email service initialization failed:", error)
      this.transporter = null
    }
  }

  private async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      if (!this.transporter) {
        console.warn("⚠️ Email transporter not available, skipping email")
        return false
      }

      await this.transporter.sendMail({
        from: process.env.SMTP_FROM || "noreply@craftsy.com",
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text,
      })

      console.log(`✅ Email sent to ${options.to}`)
      return true
    } catch (error) {
      console.error(`❌ Failed to send email to ${options.to}:`, error)
      return false
    }
  }

  private getEmailHeader(): string {
    return `
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; color: white;">
        <h1 style="margin: 0; font-size: 32px; font-weight: bold;">Craftsy</h1>
        <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Custom Crafts, Endless Possibilities</p>
      </div>
    `
  }

  private getEmailFooter(): string {
    return `
      <div style="background: #f5f5f5; padding: 30px; text-align: center; font-size: 12px; color: #666; border-top: 1px solid #ddd; margin-top: 30px;">
        <p style="margin: 0 0 10px 0;">
          <a href="${process.env.FRONTEND_URL}" style="color: #667eea; text-decoration: none;">Visit Craftsy</a> |
          <a href="${process.env.FRONTEND_URL}/contact" style="color: #667eea; text-decoration: none;">Contact Us</a> |
          <a href="${process.env.FRONTEND_URL}/privacy" style="color: #667eea; text-decoration: none;">Privacy Policy</a>
        </p>
        <p style="margin: 10px 0 0 0; color: #999;">
          © 2025 Craftsy. All rights reserved. Made with ❤️ in India.
        </p>
      </div>
    `
  }

  async sendEmailVerification(email: string, name: string, verificationLink: string): Promise<boolean> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .button { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
          .content { padding: 30px; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            <p>Welcome to Craftsy! We're thrilled to have you join our community of artisans and craft enthusiasts.</p>
            <p>Please verify your email address to complete your registration and unlock all features:</p>
            <div style="text-align: center;">
              <a href="${verificationLink}" class="button">Verify Email Address</a>
            </div>
            <p style="font-size: 13px; color: #999; margin-top: 20px;">
              If the button doesn't work, copy and paste this link in your browser:<br>
              <code style="background: #f5f5f5; padding: 5px 10px; display: inline-block; margin-top: 5px; word-break: break-all;">${verificationLink}</code>
            </p>
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              This link expires in 24 hours for security reasons.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: "Verify Your Craftsy Email Address",
      html,
    })
  }

  async sendPasswordResetEmail(email: string, name: string, resetLink: string): Promise<boolean> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .button { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
          .content { padding: 30px; }
          .alert { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            <p>We received a request to reset the password for your Craftsy account.</p>
            <div style="text-align: center;">
              <a href="${resetLink}" class="button">Reset Password</a>
            </div>
            <div class="alert">
              <strong>⚠️ Security Notice:</strong> This link expires in 1 hour. If you didn't request this, please ignore this email.
            </div>
            <p style="font-size: 13px; color: #999; margin-top: 20px;">
              If the button doesn't work, copy and paste this link:<br>
              <code style="background: #f5f5f5; padding: 5px 10px; display: inline-block; margin-top: 5px; word-break: break-all;">${resetLink}</code>
            </p>
            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              If you have any questions, please contact our support team.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: "Reset Your Craftsy Password",
      html,
    })
  }

  async sendOrderConfirmation(
    email: string,
    name: string,
    orderId: string,
    items: Array<{ name: string; quantity: number; price: number }>,
    totalAmount: number,
    deliveryAddress: string,
  ): Promise<boolean> {
    const itemsHtml = items
      .map(
        (item) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">${item.name}</td>
        <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">x${item.quantity}</td>
        <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">₹${item.price.toFixed(2)}</td>
      </tr>
    `,
      )
      .join("")

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .content { padding: 30px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .summary { background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0; }
          .summary-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee; }
          .summary-row.total { border-bottom: none; font-weight: bold; font-size: 18px; color: #667eea; padding-top: 10px; }
          .button { display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            <p>Thank you for your order! We've received your purchase and will get your handmade items ready shortly.</p>
            
            <div style="background: #f0f4ff; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #667eea;">
              <p style="margin: 0; color: #667eea; font-weight: bold;">Order Confirmation</p>
              <p style="margin: 5px 0 0 0; font-size: 24px; font-weight: bold; color: #333;">#${orderId}</p>
            </div>

            <h3 style="color: #333; margin-top: 25px; margin-bottom: 15px;">Order Details</h3>
            <table>
              <thead>
                <tr style="background: #f5f5f5;">
                  <th style="padding: 12px; text-align: left; font-weight: bold;">Item</th>
                  <th style="padding: 12px; text-align: center; font-weight: bold;">Qty</th>
                  <th style="padding: 12px; text-align: right; font-weight: bold;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>

            <div class="summary">
              <div class="summary-row">
                <span>Subtotal:</span>
                <span>₹${(totalAmount * 0.9).toFixed(2)}</span>
              </div>
              <div class="summary-row">
                <span>Tax (10%):</span>
                <span>₹${(totalAmount * 0.1).toFixed(2)}</span>
              </div>
              <div class="summary-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div class="summary-row total">
                <span>Total Amount:</span>
                <span>₹${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <h3 style="color: #333; margin-top: 25px; margin-bottom: 15px;">Delivery Address</h3>
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; border-left: 4px solid #667eea;">
              ${deliveryAddress}
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <a href="${process.env.FRONTEND_URL}/orders/${orderId}" class="button">Track Your Order</a>
            </div>

            <div style="background: #e8f5e9; padding: 15px; border-radius: 5px; margin-top: 20px; border-left: 4px solid #4caf50;">
              <p style="margin: 0; font-size: 14px; color: #2e7d32;">
                <strong>✓ Next Step:</strong> The artisan will start working on your custom items right away. You'll receive updates about the production progress!
              </p>
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              If you have any questions about your order, please don't hesitate to contact us.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: `Order Confirmation - #${orderId}`,
      html,
    })
  }

  async sendOrderStatusUpdate(
    email: string,
    name: string,
    orderId: string,
    status: string,
    message: string,
    trackingUrl?: string,
  ): Promise<boolean> {
    const statusColors: Record<string, string> = {
      confirmed: "#2196F3",
      production: "#FF9800",
      shipped: "#4CAF50",
      delivered: "#9C27B0",
      cancelled: "#F44336",
    }

    const statusMessages: Record<string, string> = {
      confirmed: "Your order has been confirmed! The artisan will start working on it soon.",
      production: "🎨 Your items are being crafted with care and attention to detail.",
      shipped: "📦 Your order is on its way! Track the shipment using the link below.",
      delivered: "✅ Your order has been delivered! We hope you love your handmade items.",
      cancelled: "Your order has been cancelled. The payment has been refunded.",
    }

    const color = statusColors[status] || "#667eea"

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .content { padding: 30px; }
          .status-badge { background: ${color}; color: white; padding: 12px 20px; border-radius: 5px; display: inline-block; font-weight: bold; font-size: 16px; margin: 20px 0; }
          .timeline { margin: 30px 0; position: relative; padding-left: 40px; }
          .timeline-item { margin-bottom: 20px; position: relative; }
          .timeline-item:before { content: ''; position: absolute; left: -40px; top: 5px; width: 24px; height: 24px; background: #ddd; border-radius: 50%; border: 3px solid white; }
          .timeline-item.active:before { background: ${color}; }
          .button { display: inline-block; padding: 10px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            
            <div style="text-align: center;">
              <p style="font-size: 14px; color: #666; margin: 0 0 10px 0;">Order Status Update</p>
              <div class="status-badge">${status.toUpperCase()}</div>
            </div>

            <p style="margin: 25px 0; font-size: 16px;">${statusMessages[status] || message}</p>

            <div style="background: #f0f4ff; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #667eea;">
              <p style="margin: 0; font-size: 14px; color: #666;">
                <strong>Order ID:</strong> #${orderId}
              </p>
            </div>

            ${trackingUrl ? `<div style="text-align: center; margin: 30px 0;"><a href="${trackingUrl}" class="button">Track Shipment</a></div>` : ""}

            <h3 style="color: #333; margin-top: 25px; margin-bottom: 15px;">Order Timeline</h3>
            <div class="timeline">
              <div class="timeline-item ${["confirmed", "production", "shipped", "delivered"].includes(status) ? "active" : ""}">
                <p style="margin: 0; font-weight: bold; color: ${status === "confirmed" || ["production", "shipped", "delivered"].includes(status) ? color : "#999"};">Order Confirmed</p>
              </div>
              <div class="timeline-item ${["production", "shipped", "delivered"].includes(status) ? "active" : ""}">
                <p style="margin: 0; font-weight: bold; color: ${["production", "shipped", "delivered"].includes(status) ? color : "#999"};">In Production</p>
              </div>
              <div class="timeline-item ${["shipped", "delivered"].includes(status) ? "active" : ""}">
                <p style="margin: 0; font-weight: bold; color: ${["shipped", "delivered"].includes(status) ? color : "#999"};">Shipped</p>
              </div>
              <div class="timeline-item ${status === "delivered" ? "active" : ""}">
                <p style="margin: 0; font-weight: bold; color: ${status === "delivered" ? color : "#999"};">Delivered</p>
              </div>
            </div>

            ${
              status === "delivered"
                ? `
              <div style="background: #e8f5e9; padding: 15px; border-radius: 5px; margin-top: 20px; border-left: 4px solid #4caf50;">
                <p style="margin: 0; font-size: 14px; color: #2e7d32;">
                  <strong>✓ Thank You!</strong> We'd love to hear your feedback. Please leave a review to help other craft enthusiasts discover this amazing product!
                </p>
              </div>
            `
                : ""
            }

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              Need help? Contact our support team or visit your account dashboard.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: `Order #${orderId} - ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      html,
    })
  }

  async sendReviewRequestEmail(
    email: string,
    name: string,
    productName: string,
    _orderId: string,
    reviewLink: string,
  ): Promise<boolean> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .content { padding: 30px; }
          .button { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
          .stars { font-size: 24px; color: #FFD700; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            <p>We hope you're enjoying your recent purchase! We'd love to hear about your experience with:</p>
            
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #667eea;">
              <p style="margin: 0; font-weight: bold; color: #333; font-size: 16px;">${productName}</p>
            </div>

            <p>Your feedback helps other craft enthusiasts discover amazing handmade products and helps artisans improve their craft!</p>

            <div style="text-align: center;">
              <a href="${reviewLink}" class="button">Share Your Review</a>
            </div>

            <div style="background: #fff3e0; padding: 15px; border-radius: 5px; margin-top: 20px; border-left: 4px solid #ff9800;">
              <p style="margin: 0; font-size: 14px; color: #e65100;">
                <strong>💡 Tip:</strong> Include photos of your item in your review! Reviews with photos are more helpful to others.
              </p>
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              Your honest feedback is invaluable to our community.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: `Share Your Review - ${productName}`,
      html,
    })
  }

  async sendPaymentConfirmation(
    email: string,
    name: string,
    paymentId: string,
    amount: number,
    orderId: string,
    paymentMethod: string,
  ): Promise<boolean> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .content { padding: 30px; }
          .receipt { background: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0; }
          .receipt-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #ddd; }
          .receipt-row.total { border: none; font-weight: bold; font-size: 18px; color: #4caf50; margin-top: 10px; padding-top: 10px; }
          .badge { display: inline-block; background: #4caf50; color: white; padding: 8px 15px; border-radius: 20px; font-weight: bold; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            <p>Payment received! Your transaction has been completed successfully.</p>
            
            <div style="text-align: center; margin: 20px 0;">
              <div class="badge">✓ PAYMENT CONFIRMED</div>
            </div>

            <div class="receipt">
              <div class="receipt-row">
                <span><strong>Payment ID:</strong></span>
                <span>${paymentId}</span>
              </div>
              <div class="receipt-row">
                <span><strong>Order ID:</strong></span>
                <span>#${orderId}</span>
              </div>
              <div class="receipt-row">
                <span><strong>Payment Method:</strong></span>
                <span>${paymentMethod}</span>
              </div>
              <div class="receipt-row">
                <span><strong>Date & Time:</strong></span>
                <span>${new Date().toLocaleString("en-IN")}</span>
              </div>
              <div class="receipt-row total">
                <span>Amount Paid:</span>
                <span>₹${amount.toFixed(2)}</span>
              </div>
            </div>

            <div style="background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #2196f3;">
              <p style="margin: 0; font-size: 14px; color: #1976d2;">
                <strong>ℹ️ What's Next:</strong> Your order is confirmed! The artisan will start working on your custom items. You'll receive updates via email and SMS.
              </p>
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              Keep this email for your records. If you have any questions about your payment or order, please reach out to our support team.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: `Payment Confirmed - ₹${amount.toFixed(2)}`,
      html,
    })
  }

  async sendWelcomeEmail(email: string, name: string, userType: string): Promise<boolean> {
    const isArtisan = userType === "artisan"

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .content { padding: 30px; }
          .feature { background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #667eea; }
          .button { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <h2 style="color: #333; margin-bottom: 10px;">Welcome to Craftsy, ${name}! 🎉</h2>
            <p>We're excited to have you join our community of ${isArtisan ? "talented artisans" : "craft enthusiasts"}!</p>

            ${
              isArtisan
                ? `
              <p style="margin-top: 25px; margin-bottom: 10px;"><strong>As an Artisan, You Can:</strong></p>
              <div class="feature">
                <strong>📸 List Your Products</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Showcase your handmade creations with high-quality photos and detailed descriptions.</p>
              </div>
              <div class="feature">
                <strong>💰 Earn Directly</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Keep 90% of your sales. We take only 10% commission - one of the lowest in India!</p>
              </div>
              <div class="feature">
                <strong>🎨 Connect with Customers</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Communicate directly with buyers, discuss custom orders, and build lasting relationships.</p>
              </div>
              <div class="feature">
                <strong>📊 Track Performance</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Access analytics, reviews, and sales data to grow your business.</p>
              </div>
              
              <p style="margin-top: 30px;">Next steps:</p>
              <ol style="color: #666;">
                <li>Complete your artisan profile with your specialization and skills</li>
                <li>Add bank details for earnings withdrawal</li>
                <li>Upload your first product collection</li>
                <li>Start accepting orders from customers worldwide!</li>
              </ol>

              <div style="text-align: center;">
                <a href="${process.env.FRONTEND_URL}/artisan-portal" class="button">Go to Artisan Dashboard</a>
              </div>
            `
                : `
              <p style="margin-top: 25px; margin-bottom: 10px;"><strong>Start Your Journey:</strong></p>
              <div class="feature">
                <strong>🛍️ Browse Collections</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Explore thousands of handmade products from skilled artisans across India.</p>
              </div>
              <div class="feature">
                <strong>🎨 Customize Items</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Create unique, personalized products that reflect your style and preferences.</p>
              </div>
              <div class="feature">
                <strong>💬 Connect with Creators</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Message artisans directly to discuss custom orders and get personal recommendations.</p>
              </div>
              <div class="feature">
                <strong>⭐ Share Your Love</strong>
                <p style="margin: 8px 0 0 0; color: #666;">Leave reviews and help other craft enthusiasts discover amazing handmade items.</p>
              </div>

              <div style="text-align: center;">
                <a href="${process.env.FRONTEND_URL}/browse" class="button">Start Shopping</a>
              </div>
            `
            }

            <div style="background: #fff3e0; padding: 15px; border-radius: 5px; margin-top: 30px; border-left: 4px solid #ff9800;">
              <p style="margin: 0; font-size: 14px; color: #e65100;">
                <strong>💡 Pro Tip:</strong> Check out our Help Center and Tutorials to get the most out of Craftsy.
              </p>
            </div>

            <p style="margin-top: 30px; color: #666; font-size: 14px;">
              Questions? We're here to help! Reach out to our support team anytime.
            </p>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: `Welcome to Craftsy, ${name}!`,
      html,
    })
  }

  async sendRefundEmail(
    email: string,
    name: string,
    orderId: string,
    refundAmount: number,
    reason: string,
  ): Promise<boolean> {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .content { padding: 30px; }
          .badge { display: inline-block; background: #2196f3; color: white; padding: 8px 15px; border-radius: 20px; font-weight: bold; font-size: 14px; margin: 20px 0; }
          .info-box { background: #e3f2fd; padding: 15px; border-radius: 5px; border-left: 4px solid #2196f3; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          ${this.getEmailHeader()}
          <div class="content">
            <p>Hello <strong>${name}</strong>,</p>
            <p>We're processing a refund for your order. Here are the details:</p>
            
            <div style="text-align: center;">
              <div class="badge">💳 REFUND APPROVED</div>
            </div>

            <div class="info-box">
              <p style="margin: 0 0 10px 0;"><strong>Order ID:</strong> #${orderId}</p>
              <p style="margin: 0 0 10px 0;"><strong>Refund Amount:</strong> <span style="font-size: 24px; color: #2196f3; font-weight: bold;">₹${refundAmount.toFixed(2)}</span></p>
              <p style="margin: 0;"><strong>Reason:</strong> ${reason}</p>
            </div>

            <h3 style="color: #333; margin-top: 25px; margin-bottom: 15px;">Refund Timeline</h3>
            <div style="background: #f9f9f9; padding: 15px; border-radius: 5px;">
              <p style="margin: 0 0 10px 0;"><strong>✓ Approved:</strong> Today</p>
              <p style="margin: 0 0 10px 0;"><strong>⏳ Processing:</strong> 1-2 business days</p>
              <p style="margin: 0;"><strong>💰 In Your Account:</strong> 5-7 business days</p>
            </div>

            <p style="margin-top: 25px; color: #666; font-size: 14px;">
              The refund will be credited to your original payment method. You'll receive a confirmation once it's processed.
            </p>

            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin-top: 20px; border-left: 4px solid #999;">
              <p style="margin: 0; font-size: 13px; color: #666;">
                If you have any questions or need further assistance, please don't hesitate to contact us.
              </p>
            </div>
          </div>
          ${this.getEmailFooter()}
        </div>
      </body>
      </html>
    `

    return this.sendEmail({
      to: email,
      subject: `Refund Approved - ₹${refundAmount.toFixed(2)}`,
      html,
    })
  }
}

export const emailService = new EmailService()
