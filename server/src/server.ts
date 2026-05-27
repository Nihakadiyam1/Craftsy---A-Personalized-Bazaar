import express, { type Application } from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDatabase } from "./config/database"
import { requestLogger } from "./middleware/requestLogger"
import { errorHandler } from "./middleware/errorHandler"
import authRoutes from "./routes/auth.routes"
import userRoutes from "./routes/user.routes"
import productRoutes from "./routes/product.routes"
import orderRoutes from "./routes/order.routes"
import reviewRoutes from "./routes/review.routes"
import paymentRoutes from "./routes/payment.routes"
import uploadRoutes from "./routes/upload.routes"
import adminRoutes from "./routes/admin.routes"
import artisanRoutes from "./routes/artisan.routes"
import cartRoutes from "./routes/cart.routes"
import wishlistRoutes from "./routes/wishlist.routes"

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ limit: "50mb", extended: true }))
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
)
app.use(requestLogger)

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Craftsy Backend is running" })
})


// API Routes
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/products", productRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/payments", paymentRoutes)
app.use("/api/upload", uploadRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/artisan", artisanRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/wishlist", wishlistRoutes)

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Craftsy Backend is running" })
})

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" })
})


// Error handler
app.use(errorHandler)

// Start server
const startServer = async () => {
  try {
    await connectDatabase()
    app.listen(PORT, () => {
      console.log(`✅ Craftsy Backend running on http://localhost:${PORT}`)
      console.log(`📚 API Documentation: http://localhost:${PORT}/api`)
    })
  } catch (error) {
    console.error("❌ Failed to start server:", error)
    process.exit(1)
  }
}

startServer()

export default app
