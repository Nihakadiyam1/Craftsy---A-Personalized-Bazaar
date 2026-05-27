"use client"

import { useState } from "react"
import { CloudinaryService, type UploadProgress } from "@/services/cloudinary.service"
import { handleApiError } from "@/lib/api-error"

export function useImageUpload() {
  const [isUploading, setIsUploading] = useState(false)
  const [progress, setProgress] = useState<UploadProgress | null>(null)
  const [error, setError] = useState<string | null>(null)

  const uploadImage = async (file: File) => {
    setIsUploading(true)
    setError(null)
    setProgress(null)

    try {
      const result = await CloudinaryService.uploadImage(file, (prog) => {
        setProgress(prog)
      })

      setIsUploading(false)
      setProgress(null)
      return result
    } catch (err) {
      const apiError = handleApiError(err)
      setError(apiError.message)
      setIsUploading(false)
      setProgress(null)
      throw err
    }
  }

  const uploadImages = async (files: File[]) => {
    setIsUploading(true)
    setError(null)
    setProgress(null)

    try {
      const results = await CloudinaryService.uploadImages(files, (index, prog) => {
        setProgress({
          ...prog,
          percentage: Math.round(((index + prog.percentage / 100) / files.length) * 100),
        })
      })

      setIsUploading(false)
      setProgress(null)
      return results
    } catch (err) {
      const apiError = handleApiError(err)
      setError(apiError.message)
      setIsUploading(false)
      setProgress(null)
      throw err
    }
  }

  const reset = () => {
    setIsUploading(false)
    setProgress(null)
    setError(null)
  }

  return {
    uploadImage,
    uploadImages,
    isUploading,
    progress,
    error,
    reset,
  }
}
