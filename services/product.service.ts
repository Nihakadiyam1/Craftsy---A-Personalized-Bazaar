import apiClient from "@/lib/api-client"
import type { Product, ProductFilters, ApiResponse, PaginatedResponse, Category } from "@/types/api"

export class ProductService {
  /**
   * Get all products with filters
   */
  static async getProducts(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams()

    if (filters?.category) params.append("category", filters.category)
    if (filters?.tags?.length) params.append("tags", filters.tags.join(","))
    if (filters?.minPrice) params.append("minPrice", filters.minPrice.toString())
    if (filters?.maxPrice) params.append("maxPrice", filters.maxPrice.toString())
    if (filters?.inStock !== undefined) params.append("inStock", filters.inStock.toString())
    if (filters?.search) params.append("search", filters.search)
    if (filters?.sortBy) params.append("sortBy", filters.sortBy)
    if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder)
    if (filters?.page) params.append("page", filters.page.toString())
    if (filters?.limit) params.append("limit", filters.limit.toString())

    const response = await apiClient.get<PaginatedResponse<Product>>(`/products?${params.toString()}`)
    return response.data
  }

  /**
   * Get a single product by ID
   */
  static async getProduct(id: string): Promise<Product> {
    const response = await apiClient.get<ApiResponse<Product>>(`/products/${id}`)
    return response.data.data!
  }

  /**
   * Create a new product
   */
  static async createProduct(data: Partial<Product>): Promise<Product> {
    const response = await apiClient.post<ApiResponse<Product>>("/products", data)
    return response.data.data!
  }

  /**
   * Update a product
   */
  static async updateProduct(id: string, data: Partial<Product>): Promise<Product> {
    const response = await apiClient.put<ApiResponse<Product>>(`/products/${id}`, data)
    return response.data.data!
  }

  /**
   * Delete a product
   */
  static async deleteProduct(id: string): Promise<void> {
    await apiClient.delete(`/products/${id}`)
  }

  /**
   * Get featured products
   */
  static async getFeaturedProducts(limit = 8): Promise<Product[]> {
    const response = await apiClient.get<ApiResponse<Product[]>>(`/products/featured?limit=${limit}`)
    return response.data.data!
  }

  /**
   * Get products by seller
   */
  static async getProductsBySeller(sellerId: string, filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams()
    if (filters?.page) params.append("page", filters.page.toString())
    if (filters?.limit) params.append("limit", filters.limit.toString())
    if (filters?.sortBy) params.append("sortBy", filters.sortBy)
    if (filters?.sortOrder) params.append("sortOrder", filters.sortOrder)

    const response = await apiClient.get<PaginatedResponse<Product>>(
      `/products/seller/${sellerId}?${params.toString()}`,
    )
    return response.data
  }

  /**
   * Get all categories
   */
  static async getCategories(): Promise<Category[]> {
    const response = await apiClient.get<ApiResponse<Category[]>>("/categories")
    return response.data.data!
  }

  /**
   * Search products
   */
  static async searchProducts(query: string, limit = 10): Promise<Product[]> {
    const response = await apiClient.get<ApiResponse<Product[]>>(`/products/search?q=${query}&limit=${limit}`)
    return response.data.data!
  }
}
