/**
 * Authentication Routes
 * Purpose: Handle all authentication endpoints
 * File: server/routes/auth.js
 */

import express from 'express'
import * as authController from '../controllers/authController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

// ═══════════════════════════════════════════════════════════
// Public Routes (No authentication required)
// ═══════════════════════════════════════════════════════════

/**
 * Register new user
 * POST /api/auth/register
 */
router.post('/register', authController.register)

/**
 * Login user
 * POST /api/auth/login
 */
router.post('/login', authController.login)

/**
 * Refresh access token
 * POST /api/auth/refresh-token
 */
router.post('/refresh-token', authController.refreshToken)

/**
 * Verify email
 * POST /api/auth/verify-email/:token
 */
router.post('/verify-email/:token', authController.verifyEmail)

/**
 * Request password reset
 * POST /api/auth/forgot-password
 */
router.post('/forgot-password', authController.requestPasswordReset)

/**
 * Reset password
 * POST /api/auth/reset-password/:token
 */
router.post('/reset-password/:token', authController.resetPassword)

// ═══════════════════════════════════════════════════════════
// Protected Routes (Authentication required)
// ═══════════════════════════════════════════════════════════

/**
 * Get current user profile
 * GET /api/auth/me
 */
router.get('/me', verifyToken, authController.getProfile)

/**
 * Logout
 * POST /api/auth/logout
 */
router.post('/logout', verifyToken, authController.logout)

/**
 * Update user profile
 * PUT /api/auth/profile
 */
router.put('/profile', verifyToken, authController.updateProfile)

/**
 * Request email verification
 * POST /api/auth/request-email-verification
 */
router.post('/request-email-verification', verifyToken, authController.requestEmailVerification)

/**
 * Change password
 * POST /api/auth/change-password
 */
router.post('/change-password', verifyToken, authController.changePassword)

// ═══════════════════════════════════════════════════════════
// Favorites Routes (kept from original)
// ═══════════════════════════════════════════════════════════

/**
 * Add favorite item
 * POST /api/auth/favorites/:foodId
 */
router.post('/favorites/:foodId', verifyToken, async (req, res, next) => {
  try {
    const User = (await import('../models/User.js')).default
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $addToSet: { favoriteItems: req.params.foodId } },
      { new: true }
    )
    res.json({
      success: true,
      message: 'Added to favorites',
      data: { user }
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Remove favorite item
 * DELETE /api/auth/favorites/:foodId
 */
router.delete('/favorites/:foodId', verifyToken, async (req, res, next) => {
  try {
    const User = (await import('../models/User.js')).default
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $pull: { favoriteItems: req.params.foodId } },
      { new: true }
    )
    res.json({
      success: true,
      message: 'Removed from favorites',
      data: { user }
    })
  } catch (error) {
    next(error)
  }
})

/**
 * Add delivery address
 * POST /api/auth/addresses
 */
router.post('/addresses', verifyToken, async (req, res, next) => {
  try {
    const { label, street, city, state, zipCode, isDefault } = req.body
    const User = (await import('../models/User.js')).default
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        $push: {
          addresses: { label, street, city, state, zipCode, isDefault }
        }
      },
      { new: true }
    )
    res.json({
      success: true,
      message: 'Address added successfully',
      data: { user }
    })
  } catch (error) {
    next(error)
  }
})

export default router
