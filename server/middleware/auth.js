/**
 * Authentication Middleware
 * Purpose: JWT verification and role-based access control
 * File: server/middleware/auth.js
 */

import jwt from 'jsonwebtoken'
import { env } from '../config/environment.js'
import { verifyAccessToken } from '../utils/jwtUtils.js'
import { UnauthorizedError, ForbiddenError } from '../utils/errorHandler.js'

/**
 * Verify JWT Token Middleware
 * Attaches decoded user info to req.user
 */
export function verifyToken(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return next(new UnauthorizedError('No token provided'))
    }

    const decoded = verifyAccessToken(token)
    req.user = decoded
    next()
  } catch (error) {
    return next(new UnauthorizedError(error.message || 'Invalid or expired token'))
  }
}

/**
 * Admin Only Middleware
 * Requires admin role
 */
export function adminOnly(req, res, next) {
  if (!req.user) {
    return next(new UnauthorizedError('Authentication required'))
  }

  if (req.user.role !== 'admin') {
    return next(new ForbiddenError('Admin access required'))
  }

  next()
}

/**
 * Customer Only Middleware
 * Requires customer role
 */
export function customerOnly(req, res, next) {
  if (!req.user) {
    return next(new UnauthorizedError('Authentication required'))
  }

  if (req.user.role !== 'customer') {
    return next(new ForbiddenError('Customer access required'))
  }

  next()
}

/**
 * Delivery Partner Only Middleware
 * Requires delivery role
 */
export function deliveryOnly(req, res, next) {
  if (!req.user) {
    return next(new UnauthorizedError('Authentication required'))
  }

  if (req.user.role !== 'delivery') {
    return next(new ForbiddenError('Delivery partner access required'))
  }

  next()
}

export default {
  verifyToken,
  adminOnly,
  customerOnly,
  deliveryOnly,
}

