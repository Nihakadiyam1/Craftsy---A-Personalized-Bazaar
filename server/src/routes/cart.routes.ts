import { Router, type Response } from "express"
import { body, validationResult } from "express-validator"
import Cart from "../models/Cart"
import Product from "../models/Product"
import { authenticate, type AuthRequest, authorizeCustomer } from "../middleware/auth"

const router = Router()

// Get cart
router.get("/", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    let cart = await Cart.findOne({ userId: req.userId }).populate("items.productId")

    if (!cart) {
      cart = await Cart.create({ userId: req.userId })
    }

    res.json({ success: true, cart })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Add to cart
router.post(
  "/add",
  authenticate,
  authorizeCustomer,
  [body("productId").notEmpty(), body("quantity").isInt({ min: 1 })],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { productId, quantity, customization } = req.body

      const product = await Product.findById(productId)
      if (!product) {
        res.status(404).json({ success: false, message: "Product not found" })
        return
      }

      let cart = await Cart.findOne({ userId: req.userId })
      if (!cart) {
        cart = await Cart.create({ userId: req.userId })
      }

      const existingItem = cart.items.find((item) => item.productId.toString() === productId)

      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        cart.items.push({
          productId,
          quantity,
          customization,
          addedAt: new Date(),
        })
      }

      cart.lastModified = new Date()
      await cart.save()

      res.json({ success: true, message: "Item added to cart", cart })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Update cart item
router.put(
  "/update/:productId",
  authenticate,
  authorizeCustomer,
  [body("quantity").isInt({ min: 0 })],
  async (req: AuthRequest, res: Response) => {
    try {
      const { quantity, customization } = req.body

      const cart = await Cart.findOne({ userId: req.userId })
      if (!cart) {
        res.status(404).json({ success: false, message: "Cart not found" })
        return
      }

      const item = cart.items.find((i) => i.productId.toString() === req.params.productId)
      if (!item) {
        res.status(404).json({ success: false, message: "Item not in cart" })
        return
      }

      if (quantity === 0) {
        cart.items = cart.items.filter((i) => i.productId.toString() !== req.params.productId)
      } else {
        item.quantity = quantity
        if (customization) item.customization = customization
      }

      cart.lastModified = new Date()
      await cart.save()

      res.json({ success: true, message: "Cart updated", cart })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Remove from cart
router.post("/remove/:productId", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId })
    if (!cart) {
      res.status(404).json({ success: false, message: "Cart not found" })
      return
    }

    cart.items = cart.items.filter((item) => item.productId.toString() !== req.params.productId)
    cart.lastModified = new Date()
    await cart.save()

    res.json({ success: true, message: "Item removed from cart", cart })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Clear cart
router.post("/clear", authenticate, authorizeCustomer, async (req: AuthRequest, res: Response) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { userId: req.userId },
      { items: [], lastModified: new Date() },
      { new: true },
    )

    res.json({ success: true, message: "Cart cleared", cart })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
