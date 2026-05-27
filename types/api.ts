// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasMore: boolean
  }
}

// Product Types
export interface Product {
  _id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string | Category
  tags: string[]
  images: ProductImage[]
  stock: number
  sku: string
  seller: string | User
  customization?: {
    colors?: string[]
    sizes?: string[]
    patterns?: string[]
    customText?: boolean
  }
  rating?: number
  reviewCount?: number
  featured?: boolean
  status: "active" | "inactive" | "draft"
  createdAt: string
  updatedAt: string
}

export interface ProductImage {
  url: string
  publicId: string
  alt?: string
  order?: number
}

export interface Category {
  _id: string
  name: string
  slug: string
  description?: string
  image?: string
  parent?: string
  level: number
  order?: number
}

export interface User {
  _id: string
  name: string
  email: string
  role: "admin" | "seller" | "user"
  avatar?: string
  phone?: string
  location?: string
  bio?: string
  speciality?: string
  category?: string
  createdAt?: string
}

// Filter Types
export interface ProductFilters {
  category?: string
  tags?: string[]
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  search?: string
  sortBy?: "price" | "name" | "createdAt" | "rating"
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

// Auth Types
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
  phone?: string
  role?: "user" | "seller"
}

export interface AuthResponse {
  success: boolean
  token: string
  user: User
  message?: string
}
