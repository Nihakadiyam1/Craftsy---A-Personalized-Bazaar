export interface CloudinaryUploadResult {
  url: string
  publicId: string
  width: number
  height: number
  format: string
}

export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

export class CloudinaryService {
  private static cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  private static uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

  /**
   * Upload an image to Cloudinary
   */
  static async uploadImage(
    file: File,
    onProgress?: (progress: UploadProgress) => void,
  ): Promise<CloudinaryUploadResult> {
    if (!this.cloudName || !this.uploadPreset) {
      throw new Error("Cloudinary configuration missing")
    }

    const formData = new FormData()
    formData.append("file", file)
    formData.append("upload_preset", this.uploadPreset)
    formData.append("folder", "craftsy")

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable && onProgress) {
          const percentage = Math.round((event.loaded / event.total) * 100)
          onProgress({
            loaded: event.loaded,
            total: event.total,
            percentage,
          })
        }
      })

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText)
          resolve({
            url: response.secure_url,
            publicId: response.public_id,
            width: response.width,
            height: response.height,
            format: response.format,
          })
        } else {
          reject(new Error("Upload failed"))
        }
      })

      xhr.addEventListener("error", () => {
        reject(new Error("Upload failed"))
      })

      xhr.open("POST", `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`)
      xhr.send(formData)
    })
  }

  /**
   * Upload multiple images
   */
  static async uploadImages(
    files: File[],
    onProgress?: (index: number, progress: UploadProgress) => void,
  ): Promise<CloudinaryUploadResult[]> {
    const results: CloudinaryUploadResult[] = []

    for (let i = 0; i < files.length; i++) {
      const result = await this.uploadImage(files[i], (progress) => {
        if (onProgress) {
          onProgress(i, progress)
        }
      })
      results.push(result)
    }

    return results
  }

  /**
   * Delete an image from Cloudinary
   */
  static async deleteImage(publicId: string): Promise<void> {
    // Note: This requires server-side implementation with API secret
    // For now, we'll just mark it as a placeholder
    console.log("Delete image:", publicId)
    // TODO: Implement server-side deletion endpoint
  }

  /**
   * Get optimized image URL
   */
  static getOptimizedUrl(publicId: string, width?: number, height?: number, quality = "auto"): string {
    if (!this.cloudName) return ""

    let transformations = `q_${quality},f_auto`
    if (width) transformations += `,w_${width}`
    if (height) transformations += `,h_${height},c_fill`

    return `https://res.cloudinary.com/${this.cloudName}/image/upload/${transformations}/${publicId}`
  }
}
