import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// In-memory user storage (for testing)
const users = new Map()

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true,
}))
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'RestaurantHub Mock Server Running' })
})

// Register endpoint
app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, password, phone } = req.body

    // Validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    // Check if email exists
    if (users.has(email)) {
      return res.status(400).json({ error: 'Email already in use' })
    }

    // Create user
    const user = {
      id: Date.now().toString(),
      name,
      email,
      password, // Note: Not hashed in mock - for testing only!
      phone,
      role: 'customer',
      createdAt: new Date()
    }

    users.set(email, user)

    // Return response
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token: 'mock-jwt-token-' + Date.now(),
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

// Login endpoint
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

    res.json({
      success: true,
      message: 'Login successful',
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get profile
app.get('/api/auth/me', (req, res) => {
  res.json({
    success: true,
    user: {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'customer'
    }
  })
})

// Get foods (mock)
app.get('/api/foods', (req, res) => {
  res.json([
    { id: 1, name: 'Pizza', price: 12.99, rating: 4.5 },
    { id: 2, name: 'Burger', price: 8.99, rating: 4.2 }
  ])
})

// Create order (mock)
app.post('/api/orders', (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    order: { id: Date.now() }
  })
})

// Create reservation (mock)
app.post('/api/reservations', (req, res) => {
  res.status(201).json({
    success: true,
    message: 'Reservation created successfully',
    reservation: { id: Date.now() }
  })
})

// Submit review (mock)
app.post('/api/reviews', (req, res) => {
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
║       🚀 RestaurantHub MOCK Server Started                 ║
╚════════════════════════════════════════════════════════════╝
📍 API URL:        http://localhost:${PORT}
🔗 CORS Origin:    http://localhost:5173
📦 Mode:           MOCK (In-Memory Users)
✅ Status:         Ready

Available Routes:
  POST   /api/auth/register
  POST   /api/auth/login
  GET    /api/auth/me
  GET    /api/foods
  POST   /api/orders
  POST   /api/reservations
  POST   /api/reviews

✨ Registration testing is ready! ✨
`)
})

export default app
