"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { EmailService } from "@/services/emailService"
import { OAuthService } from "@/services/oauthService"

interface User {
  id: string
  name: string
  email: string
  phone?: string
  userType: "customer" | "artisan"
  avatar?: string
  location?: string
  speciality?: string
  category?: string
  rating?: number
  joinedDate: string
  oauthProviders?: Array<"google" | "facebook">
  bio?: string
  experience?: string
  completedOrders?: number
  totalEarnings?: number
  isVerified?: boolean
  languages?: string[]
  skills?: string[]
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (userData: {
    name: string
    email?: string
    phone?: string
    password: string
    userType: "customer" | "artisan"
    loginMethod: "email" | "phone"
  }) => Promise<{ success: boolean; error?: string }>
  signInWithOAuth: (provider: "google" | "facebook") => Promise<void>
  handleOAuthCallback: (
    provider: "google" | "facebook",
    code: string,
    state: string,
  ) => Promise<{ success: boolean; error?: string }>
  signOut: () => void
  updateProfile: (updates: Partial<User>) => Promise<{ success: boolean; error?: string }>
  uploadProfilePhoto: (file: File) => Promise<{ success: boolean; url?: string; error?: string }>
  requestPasswordReset: (email: string) => Promise<{ success: boolean; error?: string }>
  resetPassword: (token: string, newPassword: string) => Promise<{ success: boolean; error?: string }>
  verifyResetToken: (token: string) => Promise<{ valid: boolean; email?: string; error?: string }>
  linkOAuthAccount: (provider: "google" | "facebook") => Promise<{ success: boolean; error?: string }>
  unlinkOAuthAccount: (provider: "google" | "facebook") => Promise<{ success: boolean; error?: string }>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Comprehensive mock user database with diverse artisans and customers
const mockUsers: (User & { password?: string })[] = [
  // CUSTOMERS
  {
    id: "cust_001",
    name: "Priya Sharma",
    email: "priya@example.com",
    phone: "+91-9876543210",
    password: "password123",
    userType: "customer",
    avatar: "/placeholder.svg?height=100&width=100&text=PS",
    location: "Mumbai, Maharashtra",
    joinedDate: "2024-01-15",
    bio: "Love traditional Indian crafts and handmade items",
    isVerified: true,
    languages: ["Hindi", "English", "Marathi"],
  },
  {
    id: "cust_002",
    name: "Rahul Gupta",
    email: "rahul@example.com",
    phone: "+91-9876543211",
    password: "customer123",
    userType: "customer",
    avatar: "/placeholder.svg?height=100&width=100&text=RG",
    location: "Delhi, Delhi",
    joinedDate: "2024-02-10",
    bio: "Collector of authentic Indian handicrafts",
    isVerified: true,
    languages: ["Hindi", "English", "Punjabi"],
  },
  {
    id: "cust_003",
    name: "Sneha Patel",
    email: "sneha@example.com",
    phone: "+91-9876543212",
    password: "sneha2024",
    userType: "customer",
    avatar: "/placeholder.svg?height=100&width=100&text=SP",
    location: "Ahmedabad, Gujarat",
    joinedDate: "2024-03-05",
    bio: "Interior designer who loves unique handcrafted pieces",
    isVerified: false,
    languages: ["Gujarati", "Hindi", "English"],
  },
  {
    id: "cust_004",
    name: "Vikram Singh",
    email: "vikram@example.com",
    phone: "+91-9876543213",
    password: "vikram456",
    userType: "customer",
    avatar: "/placeholder.svg?height=100&width=100&text=VS",
    location: "Jaipur, Rajasthan",
    joinedDate: "2024-01-20",
    bio: "Art enthusiast and cultural heritage lover",
    isVerified: true,
    languages: ["Hindi", "English", "Rajasthani"],
  },
  {
    id: "cust_005",
    name: "Anita Reddy",
    email: "anita@example.com",
    phone: "+91-9876543214",
    password: "anita789",
    userType: "customer",
    avatar: "/placeholder.svg?height=100&width=100&text=AR",
    location: "Hyderabad, Telangana",
    joinedDate: "2024-02-28",
    bio: "Fashion blogger promoting sustainable fashion",
    isVerified: true,
    languages: ["Telugu", "Hindi", "English"],
  },

  // ARTISANS - JEWELRY CATEGORY
  {
    id: "art_001",
    name: "Arjun Patel",
    email: "arjun@example.com",
    phone: "+91-9876543220",
    password: "artisan123",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=AP",
    location: "Jaipur, Rajasthan",
    category: "Jewelry",
    speciality: "Traditional Kundan and Meenakari Jewelry",
    rating: 4.8,
    joinedDate: "2023-08-20",
    bio: "Third-generation jewelry artisan specializing in royal Rajasthani designs",
    experience: "15 years",
    completedOrders: 245,
    totalEarnings: 485000,
    isVerified: true,
    languages: ["Hindi", "English", "Rajasthani"],
    skills: ["Kundan Work", "Meenakari", "Gold Plating", "Stone Setting"],
  },
  {
    id: "art_002",
    name: "Lakshmi Devi",
    email: "lakshmi@example.com",
    phone: "+91-9876543221",
    password: "lakshmi123",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=LD",
    location: "Mysore, Karnataka",
    category: "Jewelry",
    speciality: "Temple Jewelry and South Indian Ornaments",
    rating: 4.9,
    joinedDate: "2023-06-15",
    bio: "Master craftsperson creating authentic temple jewelry with traditional techniques",
    experience: "20 years",
    completedOrders: 189,
    totalEarnings: 356000,
    isVerified: true,
    languages: ["Kannada", "Tamil", "Hindi", "English"],
    skills: ["Temple Jewelry", "Antique Finishing", "Gemstone Work", "Traditional Designs"],
  },

  // ARTISANS - TEXTILES CATEGORY
  {
    id: "art_003",
    name: "Ravi Kumar",
    email: "ravi@example.com",
    phone: "+91-9876543222",
    password: "ravi2024",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=RK",
    location: "Varanasi, Uttar Pradesh",
    category: "Textiles",
    speciality: "Banarasi Silk Sarees and Brocade Work",
    rating: 4.7,
    joinedDate: "2023-09-10",
    bio: "Weaving magic with silk threads, creating timeless Banarasi masterpieces",
    experience: "18 years",
    completedOrders: 167,
    totalEarnings: 298000,
    isVerified: true,
    languages: ["Hindi", "English", "Bhojpuri"],
    skills: ["Silk Weaving", "Brocade Work", "Zari Work", "Traditional Patterns"],
  },
  {
    id: "art_004",
    name: "Meera Devi",
    email: "meera@example.com",
    phone: "+91-9876543223",
    password: "meera456",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=MD",
    location: "Sanganer, Rajasthan",
    category: "Textiles",
    speciality: "Block Printing and Natural Dyes",
    rating: 4.6,
    joinedDate: "2023-07-25",
    bio: "Preserving the ancient art of block printing with eco-friendly natural dyes",
    experience: "12 years",
    completedOrders: 203,
    totalEarnings: 267000,
    isVerified: true,
    languages: ["Hindi", "English", "Rajasthani"],
    skills: ["Block Printing", "Natural Dyeing", "Pattern Design", "Fabric Treatment"],
  },

  // ARTISANS - POTTERY CATEGORY
  {
    id: "art_005",
    name: "Suresh Kumhar",
    email: "suresh@example.com",
    phone: "+91-9876543224",
    password: "suresh789",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=SK",
    location: "Khurja, Uttar Pradesh",
    category: "Pottery",
    speciality: "Blue Pottery and Ceramic Art",
    rating: 4.5,
    joinedDate: "2023-10-05",
    bio: "Creating beautiful blue pottery pieces that blend tradition with contemporary design",
    experience: "14 years",
    completedOrders: 134,
    totalEarnings: 189000,
    isVerified: true,
    languages: ["Hindi", "English"],
    skills: ["Blue Pottery", "Ceramic Glazing", "Wheel Throwing", "Hand Painting"],
  },
  {
    id: "art_006",
    name: "Ganga Devi",
    email: "ganga@example.com",
    phone: "+91-9876543225",
    password: "ganga123",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=GD",
    location: "Manipur, Manipur",
    category: "Pottery",
    speciality: "Longpi Black Pottery",
    rating: 4.8,
    joinedDate: "2023-05-30",
    bio: "Master of the unique Longpi black pottery, a traditional art form of Manipur",
    experience: "16 years",
    completedOrders: 98,
    totalEarnings: 145000,
    isVerified: true,
    languages: ["Manipuri", "Hindi", "English"],
    skills: ["Black Pottery", "Traditional Firing", "Serpentine Stone Work", "Organic Shaping"],
  },

  // ARTISANS - WOODWORK CATEGORY
  {
    id: "art_007",
    name: "Ramesh Vishwakarma",
    email: "ramesh@example.com",
    phone: "+91-9876543226",
    password: "ramesh456",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=RV",
    location: "Saharanpur, Uttar Pradesh",
    category: "Woodwork",
    speciality: "Wood Carving and Inlay Work",
    rating: 4.7,
    joinedDate: "2023-04-12",
    bio: "Intricate wood carving artist creating detailed sculptures and decorative pieces",
    experience: "22 years",
    completedOrders: 156,
    totalEarnings: 234000,
    isVerified: true,
    languages: ["Hindi", "English", "Urdu"],
    skills: ["Wood Carving", "Inlay Work", "Furniture Making", "Decorative Panels"],
  },
  {
    id: "art_008",
    name: "Kiran Shetty",
    email: "kiran@example.com",
    phone: "+91-9876543227",
    password: "kiran789",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=KS",
    location: "Channapatna, Karnataka",
    category: "Woodwork",
    speciality: "Channapatna Toys and Lacquerware",
    rating: 4.6,
    joinedDate: "2023-11-18",
    bio: "Creating colorful wooden toys and lacquerware using traditional Channapatna techniques",
    experience: "10 years",
    completedOrders: 178,
    totalEarnings: 167000,
    isVerified: true,
    languages: ["Kannada", "Hindi", "English"],
    skills: ["Toy Making", "Lacquer Work", "Wood Turning", "Natural Coloring"],
  },

  // ARTISANS - METALWORK CATEGORY
  {
    id: "art_009",
    name: "Dinesh Thathera",
    email: "dinesh@example.com",
    phone: "+91-9876543228",
    password: "dinesh123",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=DT",
    location: "Jandiala Guru, Punjab",
    category: "Metalwork",
    speciality: "Brass and Copper Utensils",
    rating: 4.4,
    joinedDate: "2023-08-08",
    bio: "Traditional metalworker crafting beautiful brass and copper utensils and decorative items",
    experience: "19 years",
    completedOrders: 142,
    totalEarnings: 198000,
    isVerified: true,
    languages: ["Punjabi", "Hindi", "English"],
    skills: ["Brass Work", "Copper Crafting", "Engraving", "Traditional Utensils"],
  },
  {
    id: "art_010",
    name: "Mohan Lal",
    email: "mohan@example.com",
    phone: "+91-9876543229",
    password: "mohan456",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=ML",
    location: "Moradabad, Uttar Pradesh",
    category: "Metalwork",
    speciality: "Brassware and Metal Handicrafts",
    rating: 4.5,
    joinedDate: "2023-06-22",
    bio: "Expert in creating intricate brassware and metal handicrafts with modern designs",
    experience: "17 years",
    completedOrders: 165,
    totalEarnings: 223000,
    isVerified: true,
    languages: ["Hindi", "English", "Urdu"],
    skills: ["Brass Crafting", "Metal Engraving", "Decorative Items", "Modern Designs"],
  },

  // ARTISANS - LEATHER WORK CATEGORY
  {
    id: "art_011",
    name: "Salim Khan",
    email: "salim@example.com",
    phone: "+91-9876543230",
    password: "salim789",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=SK",
    location: "Kanpur, Uttar Pradesh",
    category: "Leather Work",
    speciality: "Leather Bags and Accessories",
    rating: 4.3,
    joinedDate: "2023-09-14",
    bio: "Skilled leather craftsman creating durable and stylish bags, wallets, and accessories",
    experience: "13 years",
    completedOrders: 187,
    totalEarnings: 176000,
    isVerified: true,
    languages: ["Hindi", "English", "Urdu"],
    skills: ["Leather Crafting", "Bag Making", "Tooling", "Dyeing"],
  },

  // ARTISANS - PAINTING CATEGORY
  {
    id: "art_012",
    name: "Radha Chitrakar",
    email: "radha@example.com",
    phone: "+91-9876543231",
    password: "radha123",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=RC",
    location: "Puri, Odisha",
    category: "Painting",
    speciality: "Pattachitra and Traditional Paintings",
    rating: 4.9,
    joinedDate: "2023-03-28",
    bio: "Master artist preserving the ancient Pattachitra tradition with contemporary themes",
    experience: "25 years",
    completedOrders: 89,
    totalEarnings: 134000,
    isVerified: true,
    languages: ["Odia", "Hindi", "English"],
    skills: ["Pattachitra", "Natural Pigments", "Traditional Themes", "Canvas Preparation"],
  },

  // ARTISANS - STONE WORK CATEGORY
  {
    id: "art_013",
    name: "Vijay Silawat",
    email: "vijay@example.com",
    phone: "+91-9876543232",
    password: "vijay456",
    userType: "artisan",
    avatar: "/placeholder.svg?height=100&width=100&text=VS",
    location: "Makrana, Rajasthan",
    category: "Stone Work",
    speciality: "Marble Carving and Inlay Work",
    rating: 4.6,
    joinedDate: "2023-07-03",
    bio: "Expert marble craftsman creating intricate carvings and pietra dura inlay work",
    experience: "21 years",
    completedOrders: 76,
    totalEarnings: 289000,
    isVerified: true,
    languages: ["Hindi", "English", "Rajasthani"],
    skills: ["Marble Carving", "Pietra Dura", "Stone Inlay", "Architectural Elements"],
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        const savedUser = localStorage.getItem("craftsy-user")
        const sessionToken = localStorage.getItem("craftsy-session")

        if (savedUser && sessionToken) {
          // Verify session is still valid (in real app, check with server)
          const userData = JSON.parse(savedUser)
          setUser(userData)
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        // Clear invalid session data
        localStorage.removeItem("craftsy-user")
        localStorage.removeItem("craftsy-session")
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Find user in mock database
      const foundUser = mockUsers.find((u) => (u.email === email || u.phone === email) && u.password === password)

      if (!foundUser) {
        return { success: false, error: "Invalid email or password" }
      }

      // Create user session
      const { password: _, ...userWithoutPassword } = foundUser
      const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      setUser(userWithoutPassword)
      localStorage.setItem("craftsy-user", JSON.stringify(userWithoutPassword))
      localStorage.setItem("craftsy-session", sessionToken)

      return { success: true }
    } catch (error) {
      console.error("Sign in error:", error)
      return { success: false, error: "An error occurred during sign in" }
    } finally {
      setIsLoading(false)
    }
  }

  const signUp = async (userData: {
    name: string
    email?: string
    phone?: string
    password: string
    userType: "customer" | "artisan"
    loginMethod: "email" | "phone"
  }): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Check if user already exists
      const existingUser = mockUsers.find((u) => u.email === userData.email || u.phone === userData.phone)

      if (existingUser) {
        return {
          success: false,
          error: `User with this ${userData.loginMethod} already exists`,
        }
      }

      // Validate required fields
      if (!userData.name.trim()) {
        return { success: false, error: "Name is required" }
      }

      if (userData.loginMethod === "email" && !userData.email) {
        return { success: false, error: "Email is required" }
      }

      if (userData.loginMethod === "phone" && !userData.phone) {
        return { success: false, error: "Phone number is required" }
      }

      if (userData.password.length < 8) {
        return { success: false, error: "Password must be at least 8 characters long" }
      }

      // Create new user
      const newUser: User = {
        id: `${userData.userType}_${Date.now()}`,
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        userType: userData.userType,
        avatar: `/placeholder.svg?height=100&width=100&text=${userData.name
          .split(" ")
          .map((n) => n[0])
          .join("")}`,
        location: "India", // Default location
        joinedDate: new Date().toISOString().split("T")[0],
        bio: userData.userType === "artisan" ? "New artisan on Craftsy" : "Craft enthusiast",
        isVerified: false,
        languages: ["Hindi", "English"],
        ...(userData.userType === "artisan" && {
          rating: 0,
          completedOrders: 0,
          totalEarnings: 0,
          experience: "0 years",
          category: "General",
          speciality: "Various crafts",
          skills: [],
        }),
      }

      // Add to mock database (in real app, this would be a server call)
      mockUsers.push({ ...newUser, password: userData.password })

      // Create session
      const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      setUser(newUser)
      localStorage.setItem("craftsy-user", JSON.stringify(newUser))
      localStorage.setItem("craftsy-session", sessionToken)

      return { success: true }
    } catch (error) {
      console.error("Sign up error:", error)
      return { success: false, error: "An error occurred during sign up" }
    } finally {
      setIsLoading(false)
    }
  }

  const signInWithOAuth = async (provider: "google" | "facebook"): Promise<void> => {
    try {
      setIsLoading(true)
      await OAuthService.initiateOAuth(provider)
    } catch (error) {
      console.error(`OAuth sign in error for ${provider}:`, error)
      setIsLoading(false)
      throw error
    }
  }

  const handleOAuthCallback = async (
    provider: "google" | "facebook",
    code: string,
    state: string,
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      // Handle OAuth callback
      const oauthResult = await OAuthService.handleCallback(provider, code, state)

      if (!oauthResult.success || !oauthResult.user) {
        return { success: false, error: oauthResult.error || "OAuth authentication failed" }
      }

      const oauthUser = oauthResult.user

      // Check if user already exists with this email
      const existingUser = mockUsers.find((u) => u.email === oauthUser.email)

      if (existingUser) {
        // Link OAuth account to existing user
        const updatedUser = {
          ...existingUser,
          oauthProviders: [...(existingUser.oauthProviders || []), provider],
        }

        // Update in mock database
        const userIndex = mockUsers.findIndex((u) => u.id === existingUser!.id)
        if (userIndex !== -1) {
          mockUsers[userIndex] = updatedUser
        }

        // Create session
        const { password: _, ...userWithoutPassword } = updatedUser
        const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

        setUser(userWithoutPassword)
        localStorage.setItem("craftsy-user", JSON.stringify(userWithoutPassword))
        localStorage.setItem("craftsy-session", sessionToken)
      } else {
        // Create new user from OAuth data
        const newUser: User = {
          id: oauthUser.id,
          name: oauthUser.name,
          email: oauthUser.email,
          userType: "customer", // Default to customer for OAuth users
          avatar: oauthUser.avatar,
          location: "India",
          joinedDate: new Date().toISOString().split("T")[0],
          oauthProviders: [provider],
          bio: "New member via social login",
          isVerified: true,
          languages: ["Hindi", "English"],
        }

        // Add to mock database
        mockUsers.push(newUser)

        // Create session
        const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

        setUser(newUser)
        localStorage.setItem("craftsy-user", JSON.stringify(newUser))
        localStorage.setItem("craftsy-session", sessionToken)
      }

      return { success: true }
    } catch (error) {
      console.error("OAuth callback error:", error)
      return { success: false, error: "Authentication failed" }
    } finally {
      setIsLoading(false)
    }
  }

  const signOut = () => {
    setUser(null)
    localStorage.removeItem("craftsy-user")
    localStorage.removeItem("craftsy-session")
    localStorage.removeItem("auth-prompt-dismissed") // Reset auth prompt
  }

  const updateProfile = async (updates: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "No user logged in" }
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedUser = { ...user, ...updates }

      // Update mock database
      const userIndex = mockUsers.findIndex((u) => u.id === user.id)
      if (userIndex !== -1) {
        mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates }
      }

      setUser(updatedUser)
      localStorage.setItem("craftsy-user", JSON.stringify(updatedUser))

      return { success: true }
    } catch (error) {
      console.error("Profile update error:", error)
      return { success: false, error: "Failed to update profile" }
    } finally {
      setIsLoading(false)
    }
  }

  const uploadProfilePhoto = async (file: File): Promise<{ success: boolean; url?: string; error?: string }> => {
    if (!user) {
      return { success: false, error: "No user logged in" }
    }

    setIsLoading(true)
    try {
      // Simulate file upload delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Validate file
      if (!file.type.startsWith("image/")) {
        return { success: false, error: "Please select a valid image file" }
      }

      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        return { success: false, error: "File size must be less than 5MB" }
      }

      // In a real app, you would upload to a cloud storage service
      // For demo, we'll create a mock URL
      const mockUrl = `/placeholder.svg?height=200&width=200&text=${user.name
        .split(" ")
        .map((n) => n[0])
        .join("")}&bg=random`

      // Update user profile with new avatar
      const updatedUser = { ...user, avatar: mockUrl }

      // Update mock database
      const userIndex = mockUsers.findIndex((u) => u.id === user.id)
      if (userIndex !== -1) {
        mockUsers[userIndex] = { ...mockUsers[userIndex], avatar: mockUrl }
      }

      setUser(updatedUser)
      localStorage.setItem("craftsy-user", JSON.stringify(updatedUser))

      return { success: true, url: mockUrl }
    } catch (error) {
      console.error("Photo upload error:", error)
      return { success: false, error: "Failed to upload photo" }
    } finally {
      setIsLoading(false)
    }
  }

  const requestPasswordReset = async (email: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      // Check if user exists
      const foundUser = mockUsers.find((u) => u.email === email)

      if (!foundUser) {
        // For security, don't reveal if email exists or not
        return { success: true }
      }

      // Send password reset email
      const result = await EmailService.sendPasswordResetEmail(email)

      if (!result.success) {
        return { success: false, error: result.error || "Failed to send reset email" }
      }

      return { success: true }
    } catch (error) {
      console.error("Password reset request error:", error)
      return { success: false, error: "An error occurred while requesting password reset" }
    } finally {
      setIsLoading(false)
    }
  }

  const verifyResetToken = async (token: string): Promise<{ valid: boolean; email?: string; error?: string }> => {
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      return EmailService.verifyResetToken(token)
    } catch (error) {
      console.error("Token verification error:", error)
      return { valid: false, error: "An error occurred while verifying token" }
    }
  }

  const resetPassword = async (token: string, newPassword: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    try {
      // Verify token first
      const tokenVerification = EmailService.verifyResetToken(token)

      if (!tokenVerification.valid) {
        return { success: false, error: tokenVerification.error }
      }

      // Validate new password
      if (newPassword.length < 8) {
        return { success: false, error: "Password must be at least 8 characters long" }
      }

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Find and update user password
      const userIndex = mockUsers.findIndex((u) => u.email === tokenVerification.email)

      if (userIndex === -1) {
        return { success: false, error: "User not found" }
      }

      // Update password
      if (mockUsers[userIndex].password) {
        mockUsers[userIndex].password = newPassword
      }

      // Mark token as used
      EmailService.markTokenAsUsed(token)

      // Send confirmation email
      await EmailService.sendPasswordChangeConfirmation(tokenVerification.email!)

      return { success: true }
    } catch (error) {
      console.error("Password reset error:", error)
      return { success: false, error: "An error occurred while resetting password" }
    } finally {
      setIsLoading(false)
    }
  }

  const linkOAuthAccount = async (provider: "google" | "facebook"): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "No user logged in" }
    }

    try {
      setIsLoading(true)
      await OAuthService.initiateOAuth(provider)
      return { success: true }
    } catch (error) {
      console.error(`Failed to link ${provider} account:`, error)
      return { success: false, error: `Failed to link ${provider} account` }
    } finally {
      setIsLoading(false)
    }
  }

  const unlinkOAuthAccount = async (provider: "google" | "facebook"): Promise<{ success: boolean; error?: string }> => {
    if (!user) {
      return { success: false, error: "No user logged in" }
    }

    setIsLoading(true)
    try {
      const result = await OAuthService.unlinkAccount(user.id, provider)

      if (result.success) {
        // Update user's OAuth providers
        const updatedProviders = user.oauthProviders?.filter((p) => p !== provider) || []
        const updatedUser = { ...user, oauthProviders: updatedProviders }

        setUser(updatedUser)
        localStorage.setItem("craftsy-user", JSON.stringify(updatedUser))
      }

      return result
    } catch (error) {
      console.error(`Failed to unlink ${provider} account:`, error)
      return { success: false, error: `Failed to unlink ${provider} account` }
    } finally {
      setIsLoading(false)
    }
  }

  const value: AuthContextType = {
    user,
    isLoading,
    signIn,
    signUp,
    signInWithOAuth,
    handleOAuthCallback,
    signOut,
    updateProfile,
    uploadProfilePhoto,
    requestPasswordReset,
    resetPassword,
    verifyResetToken,
    linkOAuthAccount,
    unlinkOAuthAccount,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
