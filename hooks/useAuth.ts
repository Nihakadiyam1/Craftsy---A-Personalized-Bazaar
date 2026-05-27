"use client"
import { useBackendAuth } from "@/contexts/BackendAuthContext"

export function useAuth() {
  const { user, loading, error, isAuthenticated, isAdmin, isSeller, login, register, logout, updateProfile, refetch } =
    useBackendAuth()

  return {
    user,
    loading,
    error,
    isAuthenticated,
    isAdmin,
    isSeller,
    login,
    register,
    logout,
    updateProfile,
    refetch,
  }
}
