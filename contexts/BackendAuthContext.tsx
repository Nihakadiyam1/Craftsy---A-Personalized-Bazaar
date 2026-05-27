"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { AuthService } from "@/services/auth.service"
import { getToken, removeToken } from "@/lib/api-client"
import { handleApiError } from "@/lib/api-error"
import type { User, LoginCredentials, RegisterData } from "@/types/api"

interface BackendAuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  signIn: (credentials: LoginCredentials) => Promise<{ success: boolean; error?: string }>
  signUp: (data: RegisterData) => Promise<{ success: boolean; error?: string }>
  signOut: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>
  refreshUser: () => Promise<void>
}

const BackendAuthContext = createContext<BackendAuthContextType | undefined>(undefined)

export function BackendAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    const token = getToken()
    if (!token) {
      setUser(null)
      setIsLoading(false)
      return
    }

    try {
      const userData = await AuthService.getCurrentUser()
      setUser(userData)
    } catch (error) {
      console.error("Failed to fetch user:", error)
      removeToken()
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const signIn = async (credentials: LoginCredentials): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      const response = await AuthService.login(credentials)
      setUser(response.user)
      return { success: true }
    } catch (error) {
      const apiError = handleApiError(error)
      return { success: false, error: apiError.message }
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      const response = await AuthService.register(data)
      setUser(response.user)
      return { success: true }
    } catch (error) {
      const apiError = handleApiError(error)
      return { success: false, error: apiError.message }
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = async (): Promise<void> => {
    setIsLoading(true)
    try {
      await AuthService.logout()
    } catch (error) {
      console.error("Logout error:", error)
    } finally {
      removeToken()
      setUser(null)
      setIsLoading(false)
    }
  }

  const updateProfile = async (data: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      const updatedUser = await AuthService.updateProfile(data)
      setUser(updatedUser)
      return { success: true }
    } catch (error) {
      const apiError = handleApiError(error)
      return { success: false, error: apiError.message }
    }
  }

  const value: BackendAuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    updateProfile,
    refreshUser,
  }

  return <BackendAuthContext.Provider value={value}>{children}</BackendAuthContext.Provider>
}

export function useBackendAuth() {
  const context = useContext(BackendAuthContext)
  if (context === undefined) {
    throw new Error("useBackendAuth must be used within a BackendAuthProvider")
  }
  return context
}
