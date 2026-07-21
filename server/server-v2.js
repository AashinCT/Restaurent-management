import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'
import { createServer } from 'http'
import { Server as SocketIO } from 'socket.io'
import multer from 'multer'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

import { connectDB } from './db.js'

// Routes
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
const httpServer = createServer(app)
const PORT = process.env.PORT || 3001 // Backend (demo ready)

// ─────────────────────────────────────────────────────────
// Socket.IO
// ─────────────────────────────────────────────────────────
const io = new SocketIO(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})

io.on('connection', (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`)

  // Customer joins their personal room
  socket.on('join-order', (orderId) => {
    socket.join(`order-${orderId}`)
    console.log(`📦 Socket ${socket.id} joined order room: order-${orderId}`)
  })

  // Admin joins the admin room
  socket.on('join-admin', () => {
    socket.join('admin-room')
    console.log(`👨‍💼 Admin socket ${socket.id} joined admin-room`)
  })

  socket.on('disconnect', () => {
    console.log(`🔌 Socket disconnected: ${socket.id}`)
  })
})

// Attach io to app so routes can emit events
app.set('io', io)

// ─────────────────────────────────────────────────────────
// Security Middleware
// ─────────────────────────────────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }, // allow serving uploaded images
  contentSecurityPolicy: false, // relax for dev; tighten in production
}))

// Rate limiting – global
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
})
app.use(globalLimiter)

// Stricter limit for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many login attempts, please try again in 15 minutes.' },
})

// ─────────────────────────────────────────────────────────
// Core Middleware
// ─────────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// ─────────────────────────────────────────────────────────
// File Uploads (Multer)
// ─────────────────────────────────────────────────────────
const uploadDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })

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

app.use('/uploads', express.static(uploadDir))

// ─────────────────────────────────────────────────────────
// Health Check
// ─────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'RestaurantHub API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
  })
})

// ─────────────────────────────────────────────────────────
// Image Upload Endpoint
// ─────────────────────────────────────────────────────────
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' })
  res.json({
    success: true,
    url: `${process.env.API_URL || 'http://localhost:3001'}/uploads/${req.file.filename}`,
    filename: req.file.filename,
  })
})

app.post('/api/upload-multiple', upload.array('images', 10), (req, res) => {
  if (!req.files?.length) return res.status(400).json({ error: 'No files uploaded' })
  const files = req.files.map(f => ({
    url: `${process.env.API_URL || 'http://localhost:3001'}/uploads/${f.filename}`,
    filename: f.filename,
  }))
  res.json({ success: true, files })
})

// ─────────────────────────────────────────────────────────
// API Routes
// ─────────────────────────────────────────────────────────
app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/foods', foodRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/users', userRoutes)
app.use('/api/coupons', couponRoutes)

// ─────────────────────────────────────────────────────────
// Error Handlers
// ─────────────────────────────────────────────────────────
// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('❌ Server error:', err.stack)
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  })
})

// ─────────────────────────────────────────────────────────
// Start Server
// ─────────────────────────────────────────────────────────
httpServer.listen(PORT, async () => {
  await connectDB()

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🚀  RestaurantHub API Server')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`📍  http://localhost:${PORT}`)
  console.log(`🌍  Environment : ${process.env.NODE_ENV || 'development'}`)
  console.log(`📡  Socket.IO   : enabled`)
  console.log(`🔒  Helmet      : enabled`)
  console.log(`⚡  Rate Limit  : 500 req / 15 min (global)`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('  Routes:')
  console.log('  POST  /api/auth/register')
  console.log('  POST  /api/auth/login')
  console.log('  GET   /api/auth/me')
  console.log('  GET   /api/foods')
  console.log('  POST  /api/foods          (admin)')
  console.log('  GET   /api/orders         (admin)')
  console.log('  POST  /api/orders')
  console.log('  GET   /api/orders/my-orders')
  console.log('  GET   /api/reservations   (admin)')
  console.log('  POST  /api/reservations')
  console.log('  GET   /api/reviews')
  console.log('  POST  /api/reviews')
  console.log('  GET   /api/users          (admin)')
  console.log('  POST  /api/upload')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
})

export { io }
export default app
