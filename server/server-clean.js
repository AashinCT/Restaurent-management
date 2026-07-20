import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'
import multer from 'multer'

import { connectDB } from './db.js'
import authRoutes from './routes/auth.js'
import foodRoutes from './routes/foods.js'
import orderRoutes from './routes/orders.js'
import reservationRoutes from './routes/reservations.js'
import reviewRoutes from './routes/reviews.js'
import userRoutes from './routes/users.js'
import couponRoutes from './routes/coupons.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

// ═══════════════════════════════════════════════════════════
// MIDDLEWARE
// ═══════════════════════════════════════════════════════════

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}))

// JSON parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// ═══════════════════════════════════════════════════════════
// FILE UPLOADS
// ═══════════════════════════════════════════════════════════
const uploadDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, `${file.fieldname}-${unique}${path.extname(file.originalname)}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (_req, file, cb) => {
    if (/jpeg|jpg|png|gif|webp/.test(path.extname(file.originalname).toLowerCase())) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'))
    }
  },
})

// Serve uploaded files
app.use('/uploads', express.static(uploadDir))

// ═══════════════════════════════════════════════════════════
// HEALTH CHECK
// ═══════════════════════════════════════════════════════════
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'RestaurantHub API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  })
})

// ═══════════════════════════════════════════════════════════
// FILE UPLOAD ENDPOINTS
// ═══════════════════════════════════════════════════════════
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }
    res.json({
      success: true,
      url: `${process.env.API_URL || 'http://localhost:3000'}/uploads/${req.file.filename}`,
      filename: req.file.filename,
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/upload-multiple', upload.array('images', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' })
    }
    const files = req.files.map(f => ({
      url: `${process.env.API_URL || 'http://localhost:3000'}/uploads/${f.filename}`,
      filename: f.filename,
    }))
    res.json({ success: true, files })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// ═══════════════════════════════════════════════════════════
// API ROUTES
// ═══════════════════════════════════════════════════════════
app.use('/api/auth', authRoutes)
app.use('/api/foods', foodRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/users', userRoutes)
app.use('/api/coupons', couponRoutes)

// ═══════════════════════════════════════════════════════════
// ERROR HANDLERS
// ═══════════════════════════════════════════════════════════

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('❌ Server error:', err)
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message,
  })
})

// ═══════════════════════════════════════════════════════════
// START SERVER
// ═══════════════════════════════════════════════════════════
app.listen(PORT, async () => {
  try {
    // Try to connect to MongoDB
    await connectDB()
    console.log('✅ MongoDB connected')
  } catch (error) {
    console.warn('⚠️  MongoDB connection failed, but server will continue')
    console.warn('   Error:', error.message)
  }
  
  console.log('\n╔════════════════════════════════════════════════════════╗')
  console.log('║     🚀 RestaurantHub API Server - Started               ║')
  console.log('╚════════════════════════════════════════════════════════╝')
  console.log(`📍  API URL        : http://localhost:${PORT}`)
  console.log(`🌍  Environment    : ${process.env.NODE_ENV || 'development'}`)
  console.log(`📦  Database       : Check logs above`)
  console.log(`🔓  CORS Origin    : ${process.env.CORS_ORIGIN || 'http://localhost:5173'}`)
  console.log('────────────────────────────────────────────────────────')
  console.log('📍 Available Routes:')
  console.log('   POST   /api/auth/register        - Register user')
  console.log('   POST   /api/auth/login           - Login user')
  console.log('   GET    /api/auth/me              - Get profile')
  console.log('   GET    /api/foods                - Get all foods')
  console.log('   POST   /api/foods                - Create food (admin)')
  console.log('   POST   /api/orders               - Create order')
  console.log('   GET    /api/orders/my-orders     - Get user orders')
  console.log('   POST   /api/reservations         - Create reservation')
  console.log('   GET    /api/reviews              - Get reviews')
  console.log('   POST   /api/reviews              - Submit review')
  console.log('   POST   /api/upload               - Upload image')
  console.log('────────────────────────────────────────────────────────')
  console.log('✅ Server ready! You can now test registration.\n')
})

export default app
