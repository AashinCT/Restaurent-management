import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here'

// Generate JWT Token
export function generateToken(userId, userRole = 'customer') {
  return jwt.sign(
    { userId, role: userRole },
    JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

// Verify JWT Token Middleware
export function verifyToken(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}

// Admin Only Middleware
export function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' })
  }
  next()
}

// Customer Only Middleware
export function customerOnly(req, res, next) {
  if (req.user?.role !== 'customer') {
    return res.status(403).json({ error: 'Customer access required' })
  }
  next()
}

// Delivery Partner Only Middleware
export function deliveryOnly(req, res, next) {
  if (req.user?.role !== 'delivery') {
    return res.status(403).json({ error: 'Delivery partner access required' })
  }
  next()
}

export default { generateToken, verifyToken, adminOnly, customerOnly, deliveryOnly }
