/**
 * Input Validators
 * Purpose: Validate and sanitize user input
 * File: server/utils/validators.js
 */

/**
 * Validate email format
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number
 * Accepts 10-digit numbers starting with 6-9
 */
export function isValidPhone(phone) {
  const phoneRegex = /^[6-9]\d{9}$/
  return phoneRegex.test(phone.replace(/\D/g, ''))
}

/**
 * Validate password strength
 * Requirements:
 * - Minimum 6 characters (for development/testing)
 * - For production, uncomment the strong requirements below
 */
export function isStrongPassword(password) {
  // Development/Testing: Simple minimum length requirement
  if (password.length < 6) {
    return false
  }

  // Uncomment for production strong password requirement:
  // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  // return passwordRegex.test(password)

  return true
}

/**
 * Get password strength feedback
 */
export function getPasswordFeedback(password) {
  const feedback = []

  if (password.length < 6) {
    feedback.push('Password must be at least 6 characters long')
  }

  // Optional: Add strong password requirements for production
  // if (!/[a-z]/.test(password)) {
  //   feedback.push('Password must contain at least one lowercase letter')
  // }
  // if (!/[A-Z]/.test(password)) {
  //   feedback.push('Password must contain at least one uppercase letter')
  // }
  // if (!/\d/.test(password)) {
  //   feedback.push('Password must contain at least one digit')
  // }
  // if (!/[@$!%*?&]/.test(password)) {
  //   feedback.push('Password must contain at least one special character (@$!%*?&)')
  // }

  return feedback
}

/**
 * Validate name
 */
export function isValidName(name) {
  // Allow letters, spaces, hyphens, apostrophes. Min 2 chars, max 50
  const nameRegex = /^[a-zA-Z\s'-]{2,50}$/
  return nameRegex.test(name)
}

/**
 * Sanitize input (prevent XSS)
 */
export function sanitizeInput(input) {
  if (typeof input !== 'string') return input
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
}

/**
 * Validate all registration fields
 */
export function validateRegistration(data) {
  const { name, email, password, phone } = data
  const errors = {}

  // Name validation
  if (!name || !name.trim()) {
    errors.name = 'Name is required'
  } else if (!isValidName(name)) {
    errors.name = 'Name must be 2-50 characters and contain only letters, spaces, hyphens, and apostrophes'
  }

  // Email validation
  if (!email || !email.trim()) {
    errors.email = 'Email is required'
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address'
  }

  // Password validation
  if (!password) {
    errors.password = 'Password is required'
  } else if (!isStrongPassword(password)) {
    const feedback = getPasswordFeedback(password)
    errors.password = feedback.join('. ')
  }

  // Phone validation
  if (!phone || !phone.trim()) {
    errors.phone = 'Phone number is required'
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number starting with 6-9'
  }

  return Object.keys(errors).length > 0 ? errors : null
}

/**
 * Validate login fields
 */
export function validateLogin(data) {
  const { email, password } = data
  const errors = {}

  if (!email || !email.trim()) {
    errors.email = 'Email is required'
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!password) {
    errors.password = 'Password is required'
  }

  return Object.keys(errors).length > 0 ? errors : null
}

/**
 * Validate password reset fields
 */
export function validatePasswordReset(data) {
  const { password, confirmPassword } = data
  const errors = {}

  if (!password) {
    errors.password = 'New password is required'
  } else if (!isStrongPassword(password)) {
    const feedback = getPasswordFeedback(password)
    errors.password = feedback.join('. ')
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password'
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return Object.keys(errors).length > 0 ? errors : null
}

/**
 * Validate profile update
 */
export function validateProfileUpdate(data) {
  const { name, phone } = data
  const errors = {}

  if (name && !isValidName(name)) {
    errors.name = 'Name must be 2-50 characters and contain only letters, spaces, hyphens, and apostrophes'
  }

  if (phone && !isValidPhone(phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number starting with 6-9'
  }

  return Object.keys(errors).length > 0 ? errors : null
}

export default {
  isValidEmail,
  isValidPhone,
  isStrongPassword,
  getPasswordFeedback,
  isValidName,
  sanitizeInput,
  validateRegistration,
  validateLogin,
  validatePasswordReset,
  validateProfileUpdate,
}
