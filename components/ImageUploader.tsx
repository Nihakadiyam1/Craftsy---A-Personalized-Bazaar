"use client"

import { useState, useRef, type ChangeEvent } from "react"
import Image from "next/image"
import { Upload, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useImageUpload } from "@/hooks/useImageUpload"
import { cn } from "@/lib/utils"

interface ImageUploaderProps {
  onUploadComplete: (urls: string[], publicIds: string[]) => void
  maxFiles?: number
  folder?: string
  existingImages?: Array<{ url: string; publicId: string }>
  className?: string
}

export function ImageUploader({
  onUploadComplete,
  maxFiles = 5,
  folder = "craftsy/products",
  existingImages = [],
  className,
}: ImageUploaderProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const [uploadedImages, setUploadedImages] = useState(existingImages)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { uploadMultiple, uploading, progress, error } = useImageUpload()

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const remainingSlots = maxFiles - uploadedImages.length - selectedFiles.length
    const filesToAdd = files.slice(0, remainingSlots)

    // Validate file types
    const validFiles = filesToAdd.filter((file) => {
      if (!file.type.startsWith("image/")) {
        alert(`${file.name} is not an image file`)
        return false
      }
      if (file.size > 5 * 1024 * 1024) {
        alert(`${file.name} is larger than 5MB`)
        return false
      }
      return true
    })

    // Create preview URLs
    const newPreviewUrls = validFiles.map((file) => URL.createObjectURL(file))

    setSelectedFiles((prev) => [...prev, ...validFiles])
    setPreviewUrls((prev) => [...prev, ...newPreviewUrls])
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return

    const results = await uploadMultiple(selectedFiles, folder)

    if (results.length > 0) {
      const newImages = results.map((r) => ({
        url: r.secure_url,
        publicId: r.public_id,
      }))

      const allImages = [...uploadedImages, ...newImages]
      setUploadedImages(allImages)
      onUploadComplete(
        allImages.map((img) => img.url),
        allImages.map((img) => img.publicId),
      )

      // Clear selected files and previews
      setSelectedFiles([])
      previewUrls.forEach((url) => URL.revokeObjectURL(url))
      setPreviewUrls([])
    }
  }

  const removeSelectedFile = (index: number) => {
    URL.revokeObjectURL(previewUrls[index])
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index))
  }

  const removeUploadedImage = (index: number) => {
    const newImages = uploadedImages.filter((_, i) => i !== index)
    setUploadedImages(newImages)
    onUploadComplete(
      newImages.map((img) => img.url),
      newImages.map((img) => img.publicId),
    )
  }

  const canAddMore = uploadedImages.length + selectedFiles.length < maxFiles

  return (
    <div className={cn("space-y-4", className)}>
      {/* Uploaded Images */}
      {uploadedImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {uploadedImages.map((image, index) => (
            <div
              key={image.publicId}
              className="relative aspect-square rounded-lg overflow-hidden border-2 border-green-500"
            >
              <Image
                src={image.url || "/placeholder.svg"}
                alt={`Uploaded ${index + 1}`}
                fill
                className="object-cover"
              />
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 h-6 w-6"
                onClick={() => removeUploadedImage(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Preview Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Selected Files ({selectedFiles.length})</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {previewUrls.map((url, index) => (
              <div key={url} className="relative aspect-square rounded-lg overflow-hidden border-2 border-blue-500">
                <Image src={url || "/placeholder.svg"} alt={`Preview ${index + 1}`} fill className="object-cover" />
                {uploading && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Loader2 className="h-6 w-6 animate-spin mx-auto mb-1" />
                      <span className="text-xs">{progress[index] || 0}%</span>
                    </div>
                  </div>
                )}
                {!uploading && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => removeSelectedFile(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Uploading images...</p>
              <Progress value={Math.round(Object.values(progress).reduce((a, b) => a + b, 0) / selectedFiles.length)} />
            </div>
          )}

          {/* Upload Button */}
          {!uploading && (
            <Button onClick={handleUpload} className="w-full">
              <Upload className="h-4 w-4 mr-2" />
              Upload {selectedFiles.length} {selectedFiles.length === 1 ? "Image" : "Images"}
            </Button>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>}

      {/* Upload Area */}
      {canAddMore && !uploading && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            className="w-full h-32 border-dashed border-2 bg-transparent"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-600">Click to select images</p>
              <p className="text-xs text-gray-400 mt-1">
                {uploadedImages.length + selectedFiles.length} / {maxFiles} images
              </p>
            </div>
          </Button>
        </div>
      )}
    </div>
  )
}
