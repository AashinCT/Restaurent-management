/**
 * JWT Utilities
 * Purpose: Centralized JWT token management (access & refresh tokens)
 * File: server/utils/jwtUtils.js
 */

import jwt from 'jsonwebtoken'
import { env } from '../config/environment.js'

/**
 * Generate Access Token (short-lived)
 * @param {string} userId - User ID
 * @param {string} role - User role
 * @returns {string} - JWT access token
 */
export function generateAccessToken(userId, role = 'customer') {
  return jwt.sign(
    {
      userId,
      role,
      type: 'access'
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn || '7d',
      audience: 'restauranthub-api',
      issuer: 'restauranthub'
    }
  )
}

/**
 * Generate Refresh Token (long-lived)
 * @param {string} userId - User ID
 * @returns {string} - JWT refresh token
 */
export function generateRefreshToken(userId) {
  return jwt.sign(
    {
      userId,
      type: 'refresh'
    },
    env.jwtSecret + '_refresh', // Different secret for refresh token
    {
      expiresIn: env.refreshTokenExpiresIn || '30d',
      audience: 'restauranthub-api',
      issuer: 'restauranthub'
    }
  )
}

/**
 * Generate Email Verification Token
 * @param {string} email - User email
 * @returns {string} - JWT verification token
 */
export function generateEmailVerificationToken(email) {
  return jwt.sign(
    {
      email,
      type: 'email-verification'
    },
    env.jwtSecret + '_email',
    {
      expiresIn: '24h'
    }
  )
}

/**
 * Generate Password Reset Token
 * @param {string} userId - User ID
 * @returns {string} - JWT password reset token
 */
export function generatePasswordResetToken(userId) {
  return jwt.sign(
    {
      userId,
      type: 'password-reset'
    },
    env.jwtSecret + '_reset',
    {
      expiresIn: '1h'
    }
  )
}

/**
 * Verify Access Token
 * @param {string} token - JWT token
 * @returns {object} - Decoded token
 * @throws {Error} - If token is invalid or expired
 */
export function verifyAccessToken(token) {
  try {
    return jwt.verify(token, env.jwtSecret, {
      audience: 'restauranthub-api',
      issuer: 'restauranthub'
    })
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Access token has expired')
    }
    throw new Error('Invalid access token')
  }
}

/**
 * Verify Refresh Token
 * @param {string} token - JWT refresh token
 * @returns {object} - Decoded token
 * @throws {Error} - If token is invalid or expired
 */
export function verifyRefreshToken(token) {
  try {
    return jwt.verify(token, env.jwtSecret + '_refresh', {
      audience: 'restauranthub-api',
      issuer: 'restauranthub'
    })
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Refresh token has expired')
    }
    throw new Error('Invalid refresh token')
  }
}

/**
 * Verify Email Verification Token
 * @param {string} token - JWT token
 * @returns {object} - Decoded token
 */
export function verifyEmailVerificationToken(token) {
  try {
    return jwt.verify(token, env.jwtSecret + '_email')
  } catch {
    throw new Error('Invalid or expired email verification token')
  }
}

/**
 * Verify Password Reset Token
 * @param {string} token - JWT token
 * @returns {object} - Decoded token
 */
export function verifyPasswordResetToken(token) {
  try {
    return jwt.verify(token, env.jwtSecret + '_reset')
  } catch {
    throw new Error('Invalid or expired password reset token')
  }
}

/**
 * Decode token without verification (for debugging)
 * @param {string} token - JWT token
 * @returns {object} - Decoded token
 */
export function decodeToken(token) {
  return jwt.decode(token)
}

/**
 * Get token expiration time
 * @param {string} token - JWT token
 * @returns {Date} - Expiration date
 */
export function getTokenExpirationTime(token) {
  const decoded = decodeToken(token)
  if (!decoded || !decoded.exp) return null
  return new Date(decoded.exp * 1000)
}

/**
 * Check if token is expired
 * @param {string} token - JWT token
 * @returns {boolean} - True if expired
 */
export function isTokenExpired(token) {
  const expirationTime = getTokenExpirationTime(token)
  if (!expirationTime) return false
  return expirationTime < new Date()
}

/**
 * Generate both access and refresh tokens
 * @param {string} userId - User ID
 * @param {string} role - User role
 * @returns {object} - { accessToken, refreshToken }
 */
export function generateTokenPair(userId, role = 'customer') {
  return {
    accessToken: generateAccessToken(userId, role),
    refreshToken: generateRefreshToken(userId)
  }
}

export default {
  generateAccessToken,
  generateRefreshToken,
  generateEmailVerificationToken,
  generatePasswordResetToken,
  verifyAccessToken,
  verifyRefreshToken,
  verifyEmailVerificationToken,
  verifyPasswordResetToken,
  decodeToken,
  getTokenExpirationTime,
  isTokenExpired,
  generateTokenPair
}
