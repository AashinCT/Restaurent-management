/**
 * Validation Middleware
 * Purpose: Input validation helpers
 * File: server/middleware/validationMiddleware.js
 */

import { ValidationError } from '../utils/errorHandler.js'

/**
 * Validate required fields
 * @param {string[]} fields - Required field names
 * @returns {Function} - Middleware function
 */
export function validateRequired(fields) {
  return (req, res, next) => {
    const errors = []

    fields.forEach(field => {
      if (!req.body[field] || (typeof req.body[field] === 'string' && !req.body[field].trim())) {
        errors.push(`${field} is required`)
      }
    })

    if (errors.length > 0) {
      throw new ValidationError('Missing required fields', errors)
    }

    next()
  }
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Is valid email
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone format (10 digits, starts with 6-9)
 * @param {string} phone - Phone to validate
 * @returns {boolean} - Is valid phone
 */
export function isValidPhone(phone) {
  const phoneRegex = /^[6-9]\d{9}$/
  return phoneRegex.test(phone)
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {boolean} - Is valid password
 */
export function isValidPassword(password) {
  return password && password.length >= 6
}

/**
 * Sanitize string input (trim, remove script tags, etc.)
 * @param {string} input - Input to sanitize
 * @returns {string} - Sanitized input
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input
  return input.trim().replace(/<[^>]*>/g, '')
}

export default {
  validateRequired,
  isValidEmail,
  isValidPhone,
  isValidPassword,
  sanitizeInput,
}
