import { Router, type Response } from "express"
import multer from "multer"
import { authenticate, type AuthRequest } from "../middleware/auth"
import { uploadService } from "../services/upload.service"
import type { Express } from "express"

const router = Router()

// Configure multer
const storage = multer.memoryStorage()
const upload = multer({
  storage,
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE) || 5242880 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"]
    if (!allowedTypes.includes(file.mimetype)) {
      cb(new Error("Invalid file type"))
    } else {
      cb(null, true)
    }
  },
})

// Upload single image
router.post("/single", authenticate, upload.single("image"), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, message: "No file provided" })
      return
    }

    const result = await uploadService.uploadImage(req.file, "craftsy/uploads")

    res.json({
      success: true,
      message: "Image uploaded successfully",
      image: result,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: (error as Error).message })
  }
})

// Upload multiple images
router.post("/multiple", authenticate, upload.array("images", 5), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.files || req.files.length === 0) {
      res.status(400).json({ success: false, message: "No files provided" })
      return
    }

    const results = await uploadService.uploadMultipleImages(req.files as Express.Multer.File[], "craftsy/uploads")

    res.json({
      success: true,
      message: "Images uploaded successfully",
      images: results,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: (error as Error).message })
  }
})

// Upload product images
router.post("/product", authenticate, upload.array("productImages", 5), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.files || req.files.length === 0) {
      res.status(400).json({ success: false, message: "No files provided" })
      return
    }

    const results = await uploadService.uploadMultipleImages(req.files as Express.Multer.File[], "craftsy/products")

    res.json({
      success: true,
      message: "Product images uploaded successfully",
      images: results,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: (error as Error).message })
  }
})

// Upload profile image
router.post("/profile", authenticate, upload.single("avatar"), async (req: AuthRequest, res: Response) => {
  try {
    if (!req.file) {
      res.status(400).json({ success: false, message: "No file provided" })
      return
    }

    const result = await uploadService.uploadImage(req.file, "craftsy/profiles")

    res.json({
      success: true,
      message: "Profile image uploaded successfully",
      image: result,
    })
  } catch (error) {
    res.status(400).json({ success: false, message: (error as Error).message })
  }
})

// Delete image
router.delete("/:publicId", authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { publicId } = req.params

    if (!publicId) {
      res.status(400).json({ success: false, message: "Public ID required" })
      return
    }

    const success = await uploadService.deleteImage(publicId)

    if (success) {
      res.json({ success: true, message: "Image deleted successfully" })
    } else {
      res.status(400).json({ success: false, message: "Failed to delete image" })
    }
  } catch (error) {
    res.status(400).json({ success: false, message: (error as Error).message })
  }
})

export default router
