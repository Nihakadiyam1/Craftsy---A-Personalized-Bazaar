import { AxiosError } from "axios"
import type { ApiResponse } from "@/types/api"

export interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
  statusCode?: number
}

export class ApiError extends Error {
  statusCode: number
  errors?: Record<string, string[]>

  constructor(message: string, statusCode = 500, errors?: Record<string, string[]>) {
    super(message)
    this.name = "ApiError"
    this.statusCode = statusCode
    this.errors = errors
  }

  static fromAxiosError(error: AxiosError): ApiError {
    const response = error.response?.data as ApiResponse

    const message = response?.message || response?.error || error.message || "An unexpected error occurred"

    const statusCode = error.response?.status || 500
    const errors = response?.errors

    return new ApiError(message, statusCode, errors)
  }

  getFieldError(field: string): string | undefined {
    if (!this.errors) return undefined
    return this.errors[field]?.[0]
  }

  hasFieldError(field: string): boolean {
    return !!this.getFieldError(field)
  }

  getAllFieldErrors(): Record<string, string> {
    if (!this.errors) return {}
    const result: Record<string, string> = {}
    for (const [field, messages] of Object.entries(this.errors)) {
      result[field] = messages[0]
    }
    return result
  }
}

export function handleApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error
  }

  if (error instanceof AxiosError) {
    return ApiError.fromAxiosError(error)
  }

  if (error instanceof Error) {
    return new ApiError(error.message)
  }

  return new ApiError("An unexpected error occurred")
}

export function getErrorMessage(error: unknown): string {
  return handleApiError(error).message
}
