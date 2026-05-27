import cloudinary from "cloudinary"
import type { UploadApiResponse } from "cloudinary"

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

class UploadService {
  async uploadImage(file: Express.Multer.File, folder = "craftsy"): Promise<{ url: string; publicId: string }> {
    try {
      if (!file) {
        throw new Error("No file provided")
      }

      // Validate file type
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"]
      if (!allowedTypes.includes(file.mimetype)) {
        throw new Error("Invalid file type. Only JPEG, PNG, and WebP allowed.")
      }

      // Validate file size
      const maxSize = Number(process.env.MAX_FILE_SIZE) || 5242880 // 5MB default
      if (file.size > maxSize) {
        throw new Error(`File size exceeds limit of ${maxSize / 1024 / 1024}MB`)
      }

      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.v2.uploader.upload_stream(
          {
            folder: folder,
            resource_type: "auto",
            quality: "auto",
            transformation: [{ width: 1000, height: 1000, crop: "fill", quality: "auto" }, { format: "webp" }],
          },
          (error: Error | null, result: UploadApiResponse | undefined) => {
            if (error) {
              console.error("❌ Cloudinary upload error:", error)
              reject(new Error("Failed to upload image"))
            } else {
              console.log("✅ Image uploaded successfully:", result?.public_id)
              resolve({
                url: result?.secure_url || "",
                publicId: result?.public_id || "",
              })
            }
          },
        )

        uploadStream.end(file.buffer)
      })
    } catch (error) {
      console.error("❌ Upload service error:", error)
      throw error
    }
  }

  async uploadMultipleImages(
    files: Express.Multer.File[],
    folder = "craftsy",
  ): Promise<Array<{ url: string; publicId: string }>> {
    try {
      if (!files || files.length === 0) {
        throw new Error("No files provided")
      }

      if (files.length > 5) {
        throw new Error("Maximum 5 images allowed")
      }

      const uploads = await Promise.all(files.map((file) => this.uploadImage(file, folder)))

      return uploads
    } catch (error) {
      console.error("❌ Batch upload error:", error)
      throw error
    }
  }

  async deleteImage(publicId: string): Promise<boolean> {
    try {
      if (!publicId) {
        throw new Error("Public ID is required")
      }

      return new Promise((resolve, reject) => {
        cloudinary.v2.uploader.destroy(publicId, (error: Error | null, result: any) => {
          if (error) {
            console.error("❌ Cloudinary delete error:", error)
            reject(new Error("Failed to delete image"))
          } else {
            console.log("✅ Image deleted:", publicId)
            resolve(result.result === "ok")
          }
        })
      })
    } catch (error) {
      console.error("❌ Delete service error:", error)
      throw error
    }
  }

  getOptimizedUrl(url: string, width?: number, height?: number): string {
    if (!url) return ""

    try {
      // Extract public ID from URL
      const parts = url.split("/")
      const publicIdWithFormat = parts[parts.length - 1]
      const publicId = publicIdWithFormat.split(".")[0]

      // Build transformations
      let transformations = "c_fill,q_auto"

      if (width) transformations += `,w_${width}`
      if (height) transformations += `,h_${height}`

      return url.replace(publicIdWithFormat, `${transformations}/${publicIdWithFormat}`)
    } catch (error) {
      console.error("❌ URL optimization error:", error)
      return url
    }
  }

  validateImageFile(file: Express.Multer.File): boolean {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"]
    const maxSize = Number(process.env.MAX_FILE_SIZE) || 5242880

    return allowedTypes.includes(file.mimetype) && file.size <= maxSize
  }
}

export const uploadService = new UploadService()
