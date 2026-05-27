"use client"

import { useState, useEffect, useCallback } from "react"
import { ProductService } from "@/services/product.service"
import { handleApiError } from "@/lib/api-error"
import type { Product, ProductFilters, PaginatedResponse } from "@/types/api"

export function useProducts(initialFilters?: ProductFilters) {
  const [products, setProducts] = useState<Product[]>([])
  const [pagination, setPagination] = useState<PaginatedResponse<Product>["pagination"] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<ProductFilters>(initialFilters || {})

  const fetchProducts = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await ProductService.getProducts(filters)
      setProducts(response.data)
      setPagination(response.pagination)
    } catch (err) {
      const apiError = handleApiError(err)
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const updateFilters = (newFilters: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }

  const refetch = () => {
    fetchProducts()
  }

  return {
    products,
    pagination,
    isLoading,
    error,
    filters,
    updateFilters,
    refetch,
  }
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await ProductService.getProduct(id)
        setProduct(data)
      } catch (err) {
        const apiError = handleApiError(err)
        setError(apiError.message)
      } finally {
        setIsLoading(false)
      }
    }

    if (id) {
      fetchProduct()
    }
  }, [id])

  const refetch = async () => {
    if (!id) return

    setIsLoading(true)
    setError(null)

    try {
      const data = await ProductService.getProduct(id)
      setProduct(data)
    } catch (err) {
      const apiError = handleApiError(err)
      setError(apiError.message)
    } finally {
      setIsLoading(false)
    }
  }

  return { product, isLoading, error, refetch }
}

export function useFeaturedProducts(limit = 8) {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const data = await ProductService.getFeaturedProducts(limit)
        setProducts(data)
      } catch (err) {
        const apiError = handleApiError(err)
        setError(apiError.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [limit])

  return { products, isLoading, error }
}
