import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import User from "../models/User"
import { authenticate, type AuthRequest } from "../middleware/auth"

const router = Router()

// Get user profile
router.get("/:userId", async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.params.userId).select("-password")

    if (!user) {
      res.status(404).json({ success: false, message: "User not found" })
      return
    }

    res.json({ success: true, user })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Update profile
router.put(
  "/",
  authenticate,
  [
    body("name").optional().trim(),
    body("bio").optional().trim().isLength({ max: 500 }),
    body("location").optional().trim(),
    body("languages").optional().isArray(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const user = await User.findByIdAndUpdate(req.userId, req.body, { new: true })

      res.json({ success: true, message: "Profile updated", user })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Change password
router.post(
  "/change-password",
  authenticate,
  [body("oldPassword").notEmpty(), body("newPassword").isLength({ min: 8 })],
  async (req: AuthRequest, res: Response) => {
    try {
      const { oldPassword, newPassword } = req.body

      const user = await User.findById(req.userId).select("+password")
      if (!user) {
        res.status(404).json({ success: false, message: "User not found" })
        return
      }

      const isValid = await user.comparePassword(oldPassword)
      if (!isValid) {
        res.status(401).json({ success: false, message: "Incorrect old password" })
        return
      }

      user.password = newPassword
      await user.save()

      res.json({ success: true, message: "Password changed successfully" })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

export default router
