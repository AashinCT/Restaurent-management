/**
 * Authentication Controller
 * Purpose: Handle all authentication logic (register, login, logout, password reset, etc.)
 * File: server/controllers/authController.js
 */

import User from '../models/User.js'
import { env } from '../config/environment.js'
import { generateTokenPair, generateRefreshToken, verifyRefreshToken } from '../utils/jwtUtils.js'
import {
  validateRegistration,
  validateLogin,
  validatePasswordReset,
  validateProfileUpdate,
  sanitizeInput
} from '../utils/validators.js'
import emailService from '../utils/emailService.js'
import {
  ValidationError,
  UnauthorizedError,
  ConflictError,
  NotFoundError
} from '../utils/errorHandler.js'

/**
 * REGISTER NEW USER
 */
export async function register(req, res, next) {
  try {
    const { name, email, password, phone } = req.body

    // Validate input
    const validationErrors = validateRegistration({ name, email, password, phone })
    if (validationErrors) {
      const errorMessages = Object.entries(validationErrors)
        .map(([field, msg]) => `${field}: ${msg}`)
        .join(', ')
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors,
        errorDetail: errorMessages
      })
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      throw new ConflictError('Email already registered. Please login or use a different email.')
    }

    // Create new user
    const user = new User({
      name: sanitizeInput(name),
      email: email.toLowerCase(),
      password, // Will be hashed by pre-save middleware
      phone: phone.replace(/\D/g, ''),
      role: 'customer',
      isEmailVerified: env.nodeEnv === 'development' // Auto-verify in dev mode
    })

    // Generate email verification token
    const emailVerificationToken = user.generateEmailVerificationToken()

    // Save user with error handling
    try {
      await user.save()
    } catch (saveError) {
      console.error('❌ User save error:', saveError.message)
      throw saveError
    }

    // Send verification email (non-blocking)
    if (env.nodeEnv !== 'development') {
      try {
        await emailService.sendEmailVerification(user, emailVerificationToken)
      } catch (emailError) {
        console.warn('⚠️  Email verification email failed (non-blocking):', emailError.message)
      }
    }

    // Generate tokens
    const { accessToken, refreshToken } = generateTokenPair(user._id.toString(), user.role)

    // Send welcome email (non-blocking)
    try {
      await emailService.sendWelcomeEmail(user)
    } catch (emailError) {
      console.warn('⚠️  Welcome email failed (non-blocking):', emailError.message)
    }

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please verify your email.',
      data: {
        accessToken,
        refreshToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          isEmailVerified: user.isEmailVerified
        }
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * LOGIN USER
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body

    // Validate input
    const validationErrors = validateLogin({ email, password })
    if (validationErrors) {
      throw new ValidationError('Validation failed', Object.values(validationErrors))
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password")
    if (!user) {
      throw new UnauthorizedError('Invalid email or password')
    }

    // Check if account is locked
    if (user.isLocked()) {
      throw new UnauthorizedError('Account temporarily locked. Try again after 30 minutes.')
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      // Increment failed login attempts
      await user.incLoginAttempts()
      throw new UnauthorizedError('Invalid email or password')
    }

    // Check if user is active
    if (!user.isActive) {
      throw new UnauthorizedError('Your account has been deactivated. Contact support.')
    }

    // Reset login attempts on successful login
    await user.resetLoginAttempts()

    // Generate tokens
    const { accessToken, refreshToken } = generateTokenPair(user._id.toString(), user.role)

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        accessToken,
        refreshToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          isEmailVerified: user.isEmailVerified,
          profileImage: user.profileImage
        }
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * REFRESH ACCESS TOKEN
 */
export async function refreshToken(req, res, next) {
  try {
    const { refreshToken: token } = req.body

    if (!token) {
      throw new UnauthorizedError('Refresh token is required')
    }

    // Verify refresh token
    const decoded = verifyRefreshToken(token)

    // Find user
    const user = await User.findById(decoded.userId)
    if (!user || !user.isActive) {
      throw new UnauthorizedError('User not found or account is inactive')
    }

    // Generate new access token
    const newAccessToken = generateTokenPair(user._id.toString(), user.role).accessToken

    res.json({
      success: true,
      data: {
        accessToken: newAccessToken
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * LOGOUT
 */
export async function logout(req, res, next) {
  try {
    // In a real app, you might invalidate the refresh token here
    // For now, just return success (token blacklist would be implemented in production)

    res.json({
      success: true,
      message: 'Logged out successfully'
    })
  } catch (error) {
    next(error)
  }
}

/**
 * GET CURRENT USER PROFILE
 */
export async function getProfile(req, res, next) {
  try {
    const user = await User.findById(req.user.userId).select('-password')

    if (!user) {
      throw new NotFoundError('User')
    }

    res.json({
      success: true,
      data: {
        user
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * UPDATE PROFILE
 */
export async function updateProfile(req, res, next) {
  try {
    const { name, phone, profileImage } = req.body

    // Validate input
    const validationErrors = validateProfileUpdate({ name, phone })
    if (validationErrors) {
      throw new ValidationError('Validation failed', Object.values(validationErrors))
    }

    // Build update object
    const updates = { updatedAt: new Date() }
    if (name) updates.name = sanitizeInput(name)
    if (phone) updates.phone = phone.replace(/\D/g, '')
    if (profileImage) updates.profileImage = profileImage

    // Update user
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      updates,
      { new: true }
    ).select('-password')

    if (!user) {
      throw new NotFoundError('User')
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        user
      }
    })
  } catch (error) {
    next(error)
  }
}

/**
 * REQUEST EMAIL VERIFICATION
 */
export async function requestEmailVerification(req, res, next) {
  try {
    const user = await User.findById(req.user.userId)

    if (!user) {
      throw new NotFoundError('User')
    }

    if (user.isEmailVerified) {
      return res.json({
        success: true,
        message: 'Email is already verified'
      })
    }

    // Generate new verification token
    const verificationToken = user.generateEmailVerificationToken()
    await user.save()

    // Send verification email
    await emailService.sendEmailVerification(user, verificationToken)

    res.json({
      success: true,
      message: 'Verification email sent. Check your inbox.'
    })
  } catch (error) {
    next(error)
  }
}

/**
 * VERIFY EMAIL
 */
export async function verifyEmail(req, res, next) {
  try {
    const { token } = req.params

    if (!token) {
      throw new ValidationError('Token is required')
    }

    // Find user with valid verification token
    const user = await User.verifyEmailToken(token)

    if (!user) {
      throw new UnauthorizedError('Invalid or expired verification token')
    }

    // Mark email as verified
    user.isEmailVerified = true
    user.emailVerificationToken = undefined
    user.emailVerificationExpires = undefined
    await user.save()

    res.json({
      success: true,
      message: 'Email verified successfully'
    })
  } catch (error) {
    next(error)
  }
}

/**
 * REQUEST PASSWORD RESET
 */
export async function requestPasswordReset(req, res, next) {
  try {
    const { email } = req.body

    if (!email) {
      throw new ValidationError('Email is required')
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() })

    if (!user) {
      // Don't reveal if email exists (security best practice)
      return res.json({
        success: true,
        message: 'If an account exists, a password reset link will be sent to the email.'
      })
    }

    // Generate password reset token
    const resetToken = user.generatePasswordResetToken()
    await user.save()

    // Send password reset email
    await emailService.sendPasswordReset(user, resetToken)

    res.json({
      success: true,
      message: 'Password reset link sent to your email.'
    })
  } catch (error) {
    next(error)
  }
}

/**
 * RESET PASSWORD
 */
export async function resetPassword(req, res, next) {
  try {
    const { token } = req.params
    const { password, confirmPassword } = req.body

    if (!token) {
      throw new ValidationError('Reset token is required')
    }

    // Validate input
    const validationErrors = validatePasswordReset({ password, confirmPassword })
    if (validationErrors) {
      throw new ValidationError('Validation failed', Object.values(validationErrors))
    }

    // Find user with valid reset token
    const user = await User.verifyPasswordResetToken(token)

    if (!user) {
      throw new UnauthorizedError('Invalid or expired password reset token')
    }

    // Update password
    user.password = password
    user.passwordChangedAt = new Date()
    user.passwordResetToken = undefined
    user.passwordResetExpires = undefined
    user.loginAttempts = 0
    await user.save()

    res.json({
      success: true,
      message: 'Password reset successfully. You can now login with your new password.'
    })
  } catch (error) {
    next(error)
  }
}

/**
 * CHANGE PASSWORD (for authenticated users)
 */
export async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body

    // Validate input
    if (!currentPassword || !newPassword || !confirmPassword) {
      throw new ValidationError('All fields are required')
    }

    if (newPassword !== confirmPassword) {
      throw new ValidationError('New passwords do not match')
    }

    // Find user
    const user = await User.findById(req.user.userId)

    if (!user) {
      throw new NotFoundError('User')
    }

    // Verify current password
    const isPasswordValid = await user.comparePassword(currentPassword)
    if (!isPasswordValid) {
      throw new UnauthorizedError('Current password is incorrect')
    }

    // Check if new password is different from old
    if (currentPassword === newPassword) {
      throw new ValidationError('New password must be different from current password')
    }

    // Update password
    user.password = newPassword
    user.passwordChangedAt = new Date()
    await user.save()

    res.json({
      success: true,
      message: 'Password changed successfully'
    })
  } catch (error) {
    next(error)
  }
}

export default {
  register,
  login,
  refreshToken,
  logout,
  getProfile,
  updateProfile,
  requestEmailVerification,
  verifyEmail,
  requestPasswordReset,
  resetPassword,
  changePassword
}
