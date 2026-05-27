interface EmailTemplate {
  subject: string
  html: string
  text: string
}

interface ResetToken {
  token: string
  email: string
  expiresAt: Date
  used: boolean
}

export class EmailService {
  private static resetTokens: ResetToken[] = []

  static async sendPasswordResetEmail(email: string): Promise<{ success: boolean; error?: string }> {
    try {
      // Generate secure reset token
      const token = this.generateResetToken()
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000) // 1 hour from now

      // Store token
      this.resetTokens.push({
        token,
        email,
        expiresAt,
        used: false,
      })

      // Clean up expired tokens
      this.cleanupExpiredTokens()

      // Generate email template
      const template = this.generatePasswordResetTemplate(email, token)

      // Simulate email sending delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In a real implementation, you would send the email here
      console.log("Password reset email sent:", {
        to: email,
        subject: template.subject,
        resetLink: `${typeof window !== "undefined" ? window.location.origin : ""}/auth/reset-password?token=${token}`,
      })

      return { success: true }
    } catch (error) {
      console.error("Failed to send password reset email:", error)
      return { success: false, error: "Failed to send reset email" }
    }
  }

  static async sendPasswordChangeConfirmation(email: string): Promise<{ success: boolean; error?: string }> {
    try {
      const template = this.generatePasswordChangeConfirmationTemplate(email)

      // Simulate email sending delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("Password change confirmation sent:", {
        to: email,
        subject: template.subject,
      })

      return { success: true }
    } catch (error) {
      console.error("Failed to send password change confirmation:", error)
      return { success: false, error: "Failed to send confirmation email" }
    }
  }

  static verifyResetToken(token: string): { valid: boolean; email?: string; error?: string } {
    const resetToken = this.resetTokens.find((t) => t.token === token)

    if (!resetToken) {
      return { valid: false, error: "Invalid reset token" }
    }

    if (resetToken.used) {
      return { valid: false, error: "Reset token has already been used" }
    }

    if (new Date() > resetToken.expiresAt) {
      return { valid: false, error: "Reset token has expired" }
    }

    return { valid: true, email: resetToken.email }
  }

  static markTokenAsUsed(token: string): void {
    const resetToken = this.resetTokens.find((t) => t.token === token)
    if (resetToken) {
      resetToken.used = true
    }
  }

  private static generateResetToken(): string {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("")
  }

  private static cleanupExpiredTokens(): void {
    const now = new Date()
    this.resetTokens = this.resetTokens.filter((token) => now <= token.expiresAt && !token.used)
  }

  private static generatePasswordResetTemplate(email: string, token: string): EmailTemplate {
    const resetLink = `${typeof window !== "undefined" ? window.location.origin : ""}/auth/reset-password?token=${token}`

    return {
      subject: "Reset Your Craftsy Password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1e40af; font-size: 28px; margin: 0;">Craftsy</h1>
            <p style="color: #0369a1; font-size: 16px; margin: 5px 0;">Connecting Artisans & Craft Lovers</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 30px; border-radius: 12px; border: 1px solid #bae6fd;">
            <h2 style="color: #1e40af; font-size: 24px; margin-bottom: 20px;">Reset Your Password</h2>
            
            <p style="color: #0c4a6e; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
              Hello! We received a request to reset the password for your Craftsy account associated with <strong>${email}</strong>.
            </p>
            
            <p style="color: #0c4a6e; font-size: 16px; line-height: 1.6; margin-bottom: 30px;">
              Click the button below to create a new password. This link will expire in 1 hour for security reasons.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetLink}" style="background: linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%); color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);">
                Reset My Password
              </a>
            </div>
            
            <p style="color: #64748b; font-size: 14px; line-height: 1.5; margin-top: 30px;">
              If you didn't request this password reset, you can safely ignore this email. Your password will remain unchanged.
            </p>
            
            <p style="color: #64748b; font-size: 14px; line-height: 1.5;">
              If the button doesn't work, copy and paste this link into your browser:<br>
              <a href="${resetLink}" style="color: #0ea5e9; word-break: break-all;">${resetLink}</a>
            </p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; font-size: 14px; margin: 0;">
              © 2024 Craftsy. Made with ❤️ for artisans and craft lovers in India.
            </p>
          </div>
        </div>
      `,
      text: `
        Craftsy - Reset Your Password
        
        Hello! We received a request to reset the password for your Craftsy account associated with ${email}.
        
        Click the link below to create a new password. This link will expire in 1 hour for security reasons.
        
        Reset Link: ${resetLink}
        
        If you didn't request this password reset, you can safely ignore this email. Your password will remain unchanged.
        
        © 2024 Craftsy. Made with ❤️ for artisans and craft lovers in India.
      `,
    }
  }

  private static generatePasswordChangeConfirmationTemplate(email: string): EmailTemplate {
    return {
      subject: "Your Craftsy Password Has Been Changed",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1e40af; font-size: 28px; margin: 0;">Craftsy</h1>
            <p style="color: #0369a1; font-size: 16px; margin: 5px 0;">Connecting Artisans & Craft Lovers</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 30px; border-radius: 12px; border: 1px solid #bbf7d0;">
            <div style="text-align: center; margin-bottom: 20px;">
              <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                <span style="color: white; font-size: 24px;">✓</span>
              </div>
            </div>
            
            <h2 style="color: #065f46; font-size: 24px; margin-bottom: 20px; text-align: center;">Password Successfully Changed</h2>
            
            <p style="color: #047857; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
              Hello! This email confirms that the password for your Craftsy account <strong>${email}</strong> has been successfully changed.
            </p>
            
            <p style="color: #047857; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
              Your account is now secure with your new password. You can continue enjoying all the amazing crafts and connecting with talented artisans on Craftsy.
            </p>
            
            <div style="background: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981; margin: 20px 0;">
              <p style="color: #065f46; font-size: 14px; margin: 0; font-weight: 600;">
                🔒 Security Tip: Keep your password safe and don't share it with anyone.
              </p>
            </div>
            
            <p style="color: #6b7280; font-size: 14px; line-height: 1.5; margin-top: 30px;">
              If you didn't make this change, please contact our support team immediately at support@craftsy.com
            </p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
            <p style="color: #64748b; font-size: 14px; margin: 0;">
              © 2024 Craftsy. Made with ❤️ for artisans and craft lovers in India.
            </p>
          </div>
        </div>
      `,
      text: `
        Craftsy - Password Successfully Changed
        
        Hello! This email confirms that the password for your Craftsy account ${email} has been successfully changed.
        
        Your account is now secure with your new password. You can continue enjoying all the amazing crafts and connecting with talented artisans on Craftsy.
        
        If you didn't make this change, please contact our support team immediately at support@craftsy.com
        
        © 2024 Craftsy. Made with ❤️ for artisans and craft lovers in India.
      `,
    }
  }
}
