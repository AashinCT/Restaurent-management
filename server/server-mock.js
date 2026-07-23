import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// In-memory user storage
const users = new Map()

// Pre-populate with test accounts
users.set('admin@restauranthub.com', {
  id: '1',
  name: 'Admin User',
  email: 'admin@restauranthub.com',
  password: 'admin123',
  phone: '9000000001',
  role: 'admin',
  createdAt: new Date()
})

users.set('customer@restauranthub.com', {
  id: '2',
  name: 'Customer User',
  email: 'customer@restauranthub.com',
  password: 'customer123',
  phone: '9000000002',
  role: 'customer',
  createdAt: new Date()
})

// Middleware
app.use(cors({
  origin: [process.env.CORS_ORIGIN || 'http://localhost:5173', 'http://localhost:5173', 'http://localhost:5174'],
  credentials: true,
}))
app.use(express.json())

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here'

// Generate JWT Token
function generateToken(userId, userRole = 'customer') {
  return jwt.sign(
    { userId, role: userRole },
    JWT_SECRET,
    { expiresIn: '7d' }
  )
}

// Auth middleware to verify token
function verifyToken(req, res, next) {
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

// ═══════════════════════════════════════════════════════════
// AUTH ROUTES
// ═══════════════════════════════════════════════════════════

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RestaurantHub Server Running' })
})

// Register
app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, password, phone } = req.body

    if (!name || !email || !password || !phone) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    if (users.has(email)) {
      return res.status(400).json({ error: 'Email already in use' })
    }

    const user = {
      id: Date.now().toString(),
      name,
      email,
      password,
      phone,
      role: 'customer',
      createdAt: new Date()
    }

    users.set(email, user)

    const token = generateToken(user.id, user.role)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Login
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }

    const user = users.get(email)
    if (!user || user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const token = generateToken(user.id, user.role)

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Get current user profile
app.get('/api/auth/me', verifyToken, (req, res) => {
  try {
    // Find user by ID from token
    let foundUser = null
    for (const [, user] of users) {
      if (user.id === req.user.userId) {
        foundUser = user
        break
      }
    }

    if (!foundUser) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      success: true,
      user: {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        phone: foundUser.phone
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update profile
app.put('/api/auth/profile', verifyToken, (req, res) => {
  try {
    const { name, phone } = req.body

    let foundUser = null
    for (const [key, user] of users) {
      if (user.id === req.user.userId) {
        foundUser = user
        if (name) user.name = name
        if (phone) user.phone = phone
        users.set(key, user)
        break
      }
    }

    if (!foundUser) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role,
        phone: foundUser.phone
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ═══════════════════════════════════════════════════════════
// FOOD ROUTES
// ═══════════════════════════════════════════════════════════

app.get('/api/foods', (req, res) => {
  res.json([
    { id: 1, name: 'Pizza', price: 12.99, rating: 4.5 },
    { id: 2, name: 'Burger', price: 8.99, rating: 4.2 }
  ])
})

// ═══════════════════════════════════════════════════════════
// ORDER ROUTES
// ═══════════════════════════════════════════════════════════

app.post('/api/orders', verifyToken, (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order: { id: Date.now() }
  })
})

// ═══════════════════════════════════════════════════════════
// RESERVATION ROUTES
// ═══════════════════════════════════════════════════════════

app.post('/api/reservations', verifyToken, (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Reservation created successfully',
    reservation: { id: Date.now() }
  })
})

// ═══════════════════════════════════════════════════════════
// REVIEW ROUTES
// ═══════════════════════════════════════════════════════════

app.post('/api/reviews', verifyToken, (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Review submitted successfully',
    review: { id: Date.now() }
  })
})

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err)
  res.status(500).json({ error: err.message })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║       🚀 RestaurantHub Server Started                      ║
╚════════════════════════════════════════════════════════════╝
📍 API URL:        http://localhost:${PORT}
🔗 CORS Origin:    ${process.env.CORS_ORIGIN || 'http://localhost:5173'}
📦 Mode:           PRODUCTION (With JWT)
✅ Status:         Ready

Pre-loaded Accounts:
  Admin:    admin@restauranthub.com / admin123
  Customer: customer@restauranthub.com / customer123

Available Routes:
  POST   /api/auth/register        - Register user
  POST   /api/auth/login           - Login user
  GET    /api/auth/me              - Get profile (protected)
  PUT    /api/auth/profile         - Update profile (protected)
  GET    /api/foods                - Get foods
  POST   /api/orders               - Create order (protected)
  POST   /api/reservations         - Create reservation (protected)
  POST   /api/reviews              - Submit review (protected)

✅ Server ready! You can now login. ✅
`)
})

export default app
