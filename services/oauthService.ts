export interface OAuthUser {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface OAuthResult {
  success: boolean
  user?: OAuthUser
  error?: string
}

export class OAuthService {
  private static readonly OAUTH_STATE_KEY = "oauth_state"
  private static readonly OAUTH_REDIRECT_URI =
    `${typeof window !== "undefined" ? window.location.origin : ""}/auth/oauth/callback`

  // Mock OAuth users for demo
  private static mockOAuthUsers = {
    google: [
      {
        id: "google_rajesh_kumar",
        name: "Rajesh Kumar",
        email: "rajesh.kumar@gmail.com",
        avatar: "/placeholder.svg?height=40&width=40&text=RK",
      },
      {
        id: "google_anita_singh",
        name: "Anita Singh",
        email: "anita.singh@gmail.com",
        avatar: "/placeholder.svg?height=40&width=40&text=AS",
      },
    ],
    facebook: [
      {
        id: "facebook_vikram_patel",
        name: "Vikram Patel",
        email: "vikram.patel@facebook.com",
        avatar: "/placeholder.svg?height=40&width=40&text=VP",
      },
      {
        id: "facebook_meera_sharma",
        name: "Meera Sharma",
        email: "meera.sharma@facebook.com",
        avatar: "/placeholder.svg?height=40&width=40&text=MS",
      },
    ],
  }

  static async initiateOAuth(provider: "google" | "facebook"): Promise<void> {
    // Generate secure state parameter
    const state = this.generateState()
    localStorage.setItem(this.OAUTH_STATE_KEY, state)

    // In a real implementation, this would redirect to the OAuth provider
    // For demo purposes, we'll simulate the OAuth flow
    if (typeof window !== "undefined") {
      // Simulate OAuth redirect with mock data
      const mockUser = this.mockOAuthUsers[provider][Math.floor(Math.random() * this.mockOAuthUsers[provider].length)]
      const mockCode = `mock_code_${Date.now()}`

      // Simulate redirect delay
      setTimeout(() => {
        window.location.href = `${this.OAUTH_REDIRECT_URI}/${provider}?code=${mockCode}&state=${state}`
      }, 1000)
    }
  }

  static async handleCallback(provider: "google" | "facebook", code: string, state: string): Promise<OAuthResult> {
    try {
      // Verify state parameter
      const storedState = localStorage.getItem(this.OAUTH_STATE_KEY)
      if (!storedState || storedState !== state) {
        return { success: false, error: "Invalid state parameter" }
      }

      // Clear stored state
      localStorage.removeItem(this.OAUTH_STATE_KEY)

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Mock OAuth token exchange and user info retrieval
      if (code.startsWith("mock_code_")) {
        const mockUser = this.mockOAuthUsers[provider][Math.floor(Math.random() * this.mockOAuthUsers[provider].length)]
        return { success: true, user: mockUser }
      }

      // In a real implementation, you would:
      // 1. Exchange the authorization code for an access token
      // 2. Use the access token to fetch user information
      // 3. Return the user data

      return { success: false, error: "Invalid authorization code" }
    } catch (error) {
      console.error("OAuth callback error:", error)
      return { success: false, error: "OAuth authentication failed" }
    }
  }

  static async unlinkAccount(
    userId: string,
    provider: "google" | "facebook",
  ): Promise<{ success: boolean; error?: string }> {
    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In a real implementation, you would make an API call to unlink the account
      console.log(`Unlinking ${provider} account for user ${userId}`)

      return { success: true }
    } catch (error) {
      console.error(`Failed to unlink ${provider} account:`, error)
      return { success: false, error: `Failed to unlink ${provider} account` }
    }
  }

  private static generateState(): string {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("")
  }

  // Real OAuth URLs (for production use)
  static getOAuthUrl(provider: "google" | "facebook"): string {
    const state = this.generateState()
    localStorage.setItem(this.OAUTH_STATE_KEY, state)

    const baseUrls = {
      google: "https://accounts.google.com/oauth2/authorize",
      facebook: "https://www.facebook.com/v18.0/dialog/oauth",
    }

    const clientIds = {
      google: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      facebook: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID,
    }

    const scopes = {
      google: "openid email profile",
      facebook: "email public_profile",
    }

    const params = new URLSearchParams({
      client_id: clientIds[provider] || "",
      redirect_uri: `${this.OAUTH_REDIRECT_URI}/${provider}`,
      scope: scopes[provider],
      response_type: "code",
      state,
    })

    return `${baseUrls[provider]}?${params.toString()}`
  }
}
