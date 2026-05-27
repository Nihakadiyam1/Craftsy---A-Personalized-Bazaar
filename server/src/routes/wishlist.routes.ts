import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import Wishlist from "../models/Wishlist"
import Product from "../models/Product"
import { authenticate, type AuthRequest, authorizeCustomer } from "../middleware/auth"

const router = Router()

// Get wishlist
router.get("/", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.userId }).populate("items.productId")

    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.userId })
    }

    res.json({ success: true, wishlist })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Add to wishlist
router.post(
  "/add",
  authenticate,
  authorizeCustomer,
  [body("productId").notEmpty()],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { productId } = req.body

      const product = await Product.findById(productId)
      if (!product) {
        res.status(404).json({ success: false, message: "Product not found" })
        return
      }

      let wishlist = await Wishlist.findOne({ userId: req.userId })
      if (!wishlist) {
        wishlist = await Wishlist.create({ userId: req.userId })
      }

      const exists = wishlist.items.some((item) => item.productId.toString() === productId)
      if (exists) {
        res.status(400).json({ success: false, message: "Item already in wishlist" })
        return
      }

      wishlist.items.push({
        productId,
        addedAt: new Date(),
      })

      await wishlist.save()

      res.json({ success: true, message: "Item added to wishlist", wishlist })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Remove from wishlist
router.post("/remove/:productId", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.userId })
    if (!wishlist) {
      res.status(404).json({ success: false, message: "Wishlist not found" })
      return
    }

    wishlist.items = wishlist.items.filter((item) => item.productId.toString() !== req.params.productId)
    await wishlist.save()

    res.json({ success: true, message: "Item removed from wishlist", wishlist })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Clear wishlist
router.post("/clear", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    const wishlist = await Wishlist.findOneAndUpdate({ userId: req.userId }, { items: [] }, { new: true })

    res.json({ success: true, message: "Wishlist cleared", wishlist })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
