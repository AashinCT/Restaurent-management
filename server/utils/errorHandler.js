/**
 * Error Handler Utility
 * Purpose: Centralized error handling with proper HTTP status codes
 * File: server/utils/errorHandler.js
 */

/**
 * Custom API Error class
 */
export class ApiError extends Error {
  constructor(message, statusCode = 500, errors = []) {
    super(message)
    this.statusCode = statusCode
    this.errors = errors
    this.isOperational = true
    Error.captureStackTrace(this, this.constructor)
  }
}

/**
 * Validation error
 */
export class ValidationError extends ApiError {
  constructor(message, errors = []) {
    super(message, 400, errors)
    this.name = 'ValidationError'
  }
}

/**
 * Not found error
 */
export class NotFoundError extends ApiError {
  constructor(resource = 'Resource') {
    super(`${resource} not found`, 404)
    this.name = 'NotFoundError'
  }
}

/**
 * Unauthorized error
 */
export class UnauthorizedError extends ApiError {
  constructor(message = 'Unauthorized') {
    super(message, 401)
    this.name = 'UnauthorizedError'
  }
}

/**
 * Forbidden error
 */
export class ForbiddenError extends ApiError {
  constructor(message = 'Forbidden') {
    super(message, 403)
    this.name = 'ForbiddenError'
  }
}

/**
 * Conflict error (duplicate, etc.)
 */
export class ConflictError extends ApiError {
  constructor(message) {
    super(message, 409)
    this.name = 'ConflictError'
  }
}

/**
 * Global error handler middleware
 * Should be the LAST middleware in the app
 */
export function errorHandler(err, req, res, next) {
  // Default error
  let error = {
    message: err.message || 'Internal Server Error',
    statusCode: err.statusCode || 500,
    errors: err.errors || [],
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message)
    error = {
      message: 'Validation Error',
      statusCode: 400,
      errors: messages,
    }
  }

  // Mongoose cast error
  if (err.name === 'CastError') {
    error = {
      message: 'Invalid ID format',
      statusCode: 400,
      errors: [],
    }
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0]
    error = {
      message: `${field} already exists`,
      statusCode: 409,
      errors: [],
    }
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = {
      message: 'Invalid token',
      statusCode: 401,
      errors: [],
    }
  }

  if (err.name === 'TokenExpiredError') {
    error = {
      message: 'Token expired',
      statusCode: 401,
      errors: [],
    }
  }

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Error:', {
      message: err.message,
      statusCode: error.statusCode,
      stack: err.stack,
    })
  }

  // Send error response
  res.status(error.statusCode).json({
    success: false,
    error: {
      message: error.message,
      statusCode: error.statusCode,
      ...(error.errors.length > 0 && { details: error.errors }),
    },
  })
}

/**
 * Async route wrapper - catches errors in async handlers
 */
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}

export default { ApiError, ValidationError, NotFoundError, UnauthorizedError, ForbiddenError, ConflictError, errorHandler, asyncHandler }
