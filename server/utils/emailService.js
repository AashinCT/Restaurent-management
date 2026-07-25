/**
 * Email Service
 * Purpose: Handle sending emails (mock for development, ready for real implementation)
 * File: server/utils/emailService.js
 */

/**
 * Mock email service for development
 * In production, integrate with nodemailer or SendGrid
 */

class EmailService {
  /**
   * Send email verification email
   */
  async sendEmailVerification(user, verificationToken) {
    const verificationUrl = `${process.env.API_URL}/auth/verify-email/${verificationToken}`

    const emailContent = `
      <h2>Verify Your Email</h2>
      <p>Hello ${user.name},</p>
      <p>Please verify your email address by clicking the link below:</p>
      <p><a href="${verificationUrl}">Verify Email</a></p>
      <p>This link will expire in 24 hours.</p>
      <p>If you didn't create this account, please ignore this email.</p>
    `

    return this.logEmail({
      to: user.email,
      subject: 'Email Verification - RestaurantHub',
      content: emailContent,
      type: 'EMAIL_VERIFICATION'
    })
  }

  /**
   * Send password reset email
   */
  async sendPasswordReset(user, resetToken) {
    const resetUrl = `${process.env.API_URL}/auth/reset-password/${resetToken}`

    const emailContent = `
      <h2>Reset Your Password</h2>
      <p>Hello ${user.name},</p>
      <p>You requested to reset your password. Click the link below:</p>
      <p><a href="${resetUrl}">Reset Password</a></p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email and your password will remain unchanged.</p>
    `

    return this.logEmail({
      to: user.email,
      subject: 'Password Reset - RestaurantHub',
      content: emailContent,
      type: 'PASSWORD_RESET'
    })
  }

  /**
   * Send welcome email
   */
  async sendWelcomeEmail(user) {
    const emailContent = `
      <h2>Welcome to RestaurantHub!</h2>
      <p>Hello ${user.name},</p>
      <p>Your account has been successfully created. Start exploring delicious food options!</p>
      <p>Happy ordering!</p>
    `

    return this.logEmail({
      to: user.email,
      subject: 'Welcome to RestaurantHub',
      content: emailContent,
      type: 'WELCOME'
    })
  }

  /**
   * Send order confirmation email
   */
  async sendOrderConfirmation(user, order) {
    const emailContent = `
      <h2>Order Confirmation</h2>
      <p>Hello ${user.name},</p>
      <p>Your order #${order.orderNumber} has been placed successfully.</p>
      <p><strong>Order Details:</strong></p>
      <p>Items: ${order.items.length}</p>
      <p>Total: ₹${order.total}</p>
      <p>Status: ${order.status}</p>
      <p>Thank you for ordering with RestaurantHub!</p>
    `

    return this.logEmail({
      to: user.email,
      subject: `Order Confirmation - #${order.orderNumber}`,
      content: emailContent,
      type: 'ORDER_CONFIRMATION'
    })
  }

  /**
   * Log email (development - replace with actual email service in production)
   */
  logEmail(emailData) {
    console.log('\n' + '═'.repeat(60))
    console.log('📧 EMAIL QUEUED FOR SENDING')
    console.log('═'.repeat(60))
    console.log(`To:       ${emailData.to}`)
    console.log(`Subject:  ${emailData.subject}`)
    console.log(`Type:     ${emailData.type}`)
    console.log(`Time:     ${new Date().toISOString()}`)
    console.log('─'.repeat(60))
    console.log('Content Preview:')
    console.log(emailData.content.replace(/<[^>]*>/g, '').substring(0, 100) + '...')
    console.log('═'.repeat(60) + '\n')

    // In production, send actual email here
    // return nodemailer.transporter.sendMail({...})

    // For now, return success
    return Promise.resolve({
      success: true,
      message: 'Email queued (development mode)'
    })
  }
}

export default new EmailService()
