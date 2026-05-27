import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import jwt, { SignOptions, Secret } from "jsonwebtoken"
import User from "../models/User"
import Artisan from "../models/Artisan"
import Cart from "../models/Cart"
import Wishlist from "../models/Wishlist"
import { authenticate, type AuthRequest } from "../middleware/auth"
import { emailService } from "../services/email.service"
import crypto from "crypto"

const router = Router()

// ✅ FIXED Generate JWT
const generateToken = (userId: string, userType: string): string => {
  const secret = process.env.JWT_SECRET as Secret
  if (!secret) {
    throw new Error("JWT_SECRET not defined in environment variables")
  }

  // explicitly type the options
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRATION as any) || "24h", // cast to any to allow string
  }

  return jwt.sign({ userId, userType }, secret, options)
}

// ✅ Register
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("phone").matches(/^[0-9]{10}$/).withMessage("Phone must be 10 digits"),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
    body("userType").isIn(["customer", "artisan"]).withMessage("Invalid user type"),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { name, email, phone, password, userType } = req.body

      const existingUser = await User.findOne({ email })
      if (existingUser) {
        res.status(400).json({ success: false, message: "User already exists" })
        return
      }

      const user = await User.create({
        name,
        email,
        phone,
        password,
        userType,
        isVerified: true,
      })

      await Cart.create({ userId: user._id })
      await Wishlist.create({ userId: user._id })

      if (userType === "artisan") {
        await Artisan.create({
          userId: user._id,
          speciality: "",
          category: "Other",
          experience: "0 years",
          isApproved: false,
          bankDetails: {
            accountNumber: "",
            ifscCode: "",
            accountHolderName: "",
          },
        })
      }

      const token = generateToken(user._id.toString(), userType)

      res.status(201).json({
        success: true,
        message: "Registration successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          userType: user.userType,
        },
      })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  }
)

// ✅ Login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password required"),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { email, password } = req.body
      const user = await User.findOne({ email }).select("+password")

      if (!user) {
        res.status(401).json({ success: false, message: "Invalid credentials" })
        return
      }

      if (user.suspended) {
        res.status(403).json({ success: false, message: `Account suspended: ${user.suspensionReason}` })
        return
      }

      const isPasswordValid = await user.comparePassword(password)
      if (!isPasswordValid) {
        res.status(401).json({ success: false, message: "Invalid credentials" })
        return
      }

      const token = generateToken(user._id.toString(), user.userType)

      res.json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          userType: user.userType,
        },
      })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  }
)

// ✅ Get current user
router.get("/me", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password")
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" })
      return
    }
    res.json({ success: true, user })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// ✅ Forgot password
router.post("/forgot-password", [body("email").isEmail()], async (req: AuthRequest, res: Response) => {
  try {
    const { email } = req.body
    const user = await User.findOne({ email })
    if (!user) {
      res.status(404).json({ success: false, message: "User not found" })
      return
    }

    const resetToken = crypto.randomBytes(32).toString("hex")
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex")

    await User.updateOne(
      { _id: user._id },
      { verificationToken: hashedToken, verificationTokenExpiry: new Date(Date.now() + 3600000) }
    )

    const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`
    await emailService.sendPasswordResetEmail(user.email, user.name, resetLink)

    res.json({ success: true, message: "Password reset email sent" })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// ✅ Reset password
router.post(
  "/reset-password",
  [body("token").notEmpty(), body("password").isLength({ min: 8 })],
  async (req: AuthRequest, res: Response) => {
    try {
      const { token, password } = req.body
      const hashedToken = crypto.createHash("sha256").update(token).digest("hex")

      const user = await User.findOne({
        verificationToken: hashedToken,
        verificationTokenExpiry: { $gt: new Date() },
      })

      if (!user) {
        res.status(400).json({ success: false, message: "Invalid or expired token" })
        return
      }

      user.password = password
      user.verificationToken = undefined
      user.verificationTokenExpiry = undefined
      await user.save()

      res.json({ success: true, message: "Password reset successful" })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  }
)

export default router
