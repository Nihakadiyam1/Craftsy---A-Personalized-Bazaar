import { Router, type Response } from "express"
import { body, validationResult, query } from "express-validator"
import Product from "../models/Product"
import { authenticate, type AuthRequest, authorizeArtisan } from "../middleware/auth"

const router = Router()

// Get all products with filters
router.get(
  "/",
  [
    query("category").optional(),
    query("minPrice").optional().isFloat({ min: 0 }),
    query("maxPrice").optional().isFloat({ min: 0 }),
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1 }),
    query("featured").optional().isBoolean(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const { category, minPrice, maxPrice, page = 1, limit = 20, featured, search } = req.query

      const pageNum = Number(page)
      const limitNum = Number(limit)
      const skip = (pageNum - 1) * limitNum

      const filter: any = { status: "active" }

      if (category) filter.category = category
      if (featured === "true") filter.featured = true
      if (minPrice || maxPrice) {
        filter.price = {}
        if (minPrice) filter.price.$gte = Number(minPrice)
        if (maxPrice) filter.price.$lte = Number(maxPrice)
      }
      if (search) {
        filter.$or = [{ name: { $regex: search, $options: "i" } }, { description: { $regex: search, $options: "i" } }]
      }

      const products = await Product.find(filter)
        .populate("artisanId", "name avatar")
        .skip(skip)
        .limit(limitNum)
        .sort({ createdAt: -1 })

      const total = await Product.countDocuments(filter)

      res.json({
        success: true,
        products,
        pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
      })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)

// Get single product
router.get("/:productId", async (req: AuthRequest, res: Response) => {
  try {
    const product = await Product.findById(req.params.productId).populate("artisanId", "name avatar location rating")

    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" })
      return
    }

    res.json({ success: true, product })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Create product (artisan only)
router.post(
  "/",
  authenticate,
  authorizeArtisan,
  [
    body("name").notEmpty(),
    body("description").notEmpty(),
    body("price").isFloat({ min: 0 }),
    body("category").notEmpty(),
    body("stock").isInt({ min: 0 }),
    body("productionTime").isInt({ min: 1 }),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() })
        return
      }

      const { sku } = req.body   // ✅ fixed here

      // Check unique SKU
      const existingSku = await Product.findOne({ sku })
      if (existingSku) {
        res.status(400).json({ success: false, message: "SKU already exists" })
        return
      }

      const product = await Product.create({
        ...req.body,
        artisanId: req.userId,
      })

      res.status(201).json({ success: true, message: "Product created", product })
    } catch (error) {
      res.status(500).json({ success: false, message: (error as Error).message })
    }
  },
)


// Update product (artisan only)
router.put("/:productId", authenticate, authorizeArtisan, async (req: AuthRequest, res: Response) => {
  try {
    const product = await Product.findById(req.params.productId)

    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" })
      return
    }

    if (product.artisanId.toString() !== req.userId) {
      res.status(403).json({ success: false, message: "Unauthorized" })
      return
    }

    const updated = await Product.findByIdAndUpdate(req.params.productId, req.body, { new: true })

    res.json({ success: true, message: "Product updated", product: updated })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Delete product (artisan only)
router.delete("/:productId", authenticate, authorizeArtisan, async (req: AuthRequest, res: Response) => {
  try {
    const product = await Product.findById(req.params.productId)

    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" })
      return
    }

    if (product.artisanId.toString() !== req.userId) {
      res.status(403).json({ success: false, message: "Unauthorized" })
      return
    }

    await Product.findByIdAndDelete(req.params.productId)

    res.json({ success: true, message: "Product deleted" })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

// Get artisan products
router.get("/artisan/:artisanId", async (req: AuthRequest, res: Response) => {
  try {
    const products = await Product.find({ artisanId: req.params.artisanId, status: "active" })

    res.json({ success: true, products })
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message })
  }
})

export default router
