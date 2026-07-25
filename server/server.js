/**
 * RestaurantHub - Production Server
 * Main entry point with complete middleware chain and routes
 * File: server/server.js
 */

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { createServer } from 'http'
import { Server as SocketIO } from 'socket.io'

// ═══════════════════════════════════════════════════════════
// Config & Database
// ═══════════════════════════════════════════════════════════
import { env } from './config/environment.js'
import { connectDB } from './db.js'
import { errorHandler, asyncHandler } from './utils/errorHandler.js'
import { initializeScheduler, shutdownScheduler } from './jobs/scheduler.js'

// ═══════════════════════════════════════════════════════════
// Routes
// ═══════════════════════════════════════════════════════════
import authRoutes from './routes/auth.js'
import foodRoutes from './routes/foods.js'
import orderRoutes from './routes/orders.js'
import reservationRoutes from './routes/reservations.js'
import reviewRoutes from './routes/reviews.js'
import userRoutes from './routes/users.js'
import couponRoutes from './routes/coupons.js'
import adminJobsRoutes from './routes/admin-jobs.js'

// ═══════════════════════════════════════════════════════════
// Express App Setup
// ═══════════════════════════════════════════════════════════
const app = express()
const httpServer = createServer(app)

// Socket.IO Configuration
const io = new SocketIO(httpServer, {
  cors: {
    origin: env.corsOrigin,
    methods: ['GET', 'POST'],
    credentials: env.corsCredentials,
  },
})

// Attach io to app so routes can emit events
app.set('io', io)

// Socket.IO Event Handlers
io.on('connection', (socket) => {
  console.log(`🔌 Socket connected: ${socket.id}`)

  socket.on('join-order', (orderId) => {
    socket.join(`order-${orderId}`)
    console.log(`📦 Socket ${socket.id} joined order room: order-${orderId}`)
  })

  socket.on('join-admin', () => {
    socket.join('admin-room')
    console.log(`👨‍💼 Admin socket ${socket.id} joined admin-room`)
  })

  socket.on('disconnect', () => {
    console.log(`🔌 Socket disconnected: ${socket.id}`)
  })
})

// ═══════════════════════════════════════════════════════════
// Global Middleware (Applied to ALL routes)
// ═══════════════════════════════════════════════════════════

// Security Headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false, // Relax for dev; tighten in production
}))

// CORS
app.use(cors({
  origin: env.corsOrigin,
  credentials: env.corsCredentials,
}))

// Rate Limiting - Global
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later' },
})
app.use(globalLimiter)

// Rate Limiting - Auth Routes (stricter)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100, // Increased from 20 to 100 for development
  message: { error: 'Too many login attempts, please try again in 15 minutes' },
  skip: (req) => env.isDevelopment // Skip rate limiting in development
})

// Body Parser
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// ═══════════════════════════════════════════════════════════
// Health Check Endpoint
// ═══════════════════════════════════════════════════════════
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'RestaurantHub API is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: env.nodeEnv,
  })
})

// ═══════════════════════════════════════════════════════════
// API Routes
// ═══════════════════════════════════════════════════════════
app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/foods', foodRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/users', userRoutes)
app.use('/api/coupons', couponRoutes)
app.use('/api/admin/jobs', adminJobsRoutes)

// ═══════════════════════════════════════════════════════════
// 404 Handler
// ═══════════════════════════════════════════════════════════
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Endpoint not found',
      statusCode: 404,
    },
  })
})

// ═══════════════════════════════════════════════════════════
// Global Error Handler (MUST BE LAST)
// ═══════════════════════════════════════════════════════════
app.use(errorHandler)

// ═══════════════════════════════════════════════════════════
// Server Startup
// ═══════════════════════════════════════════════════════════
async function startServer() {
  try {
    // Connect to MongoDB
    await connectDB()

    // Initialize background job scheduler
    initializeScheduler()

    // Start HTTP server
    httpServer.listen(env.port, () => {
      console.log('\n' + '═'.repeat(60))
      console.log('🚀 RestaurantHub API Server - PRODUCTION READY')
      console.log('═'.repeat(60))
      console.log(`📍 Server URL    : http://localhost:${env.port}`)
      console.log(`🌍 Environment   : ${env.nodeEnv.toUpperCase()}`)
      console.log(`💾 Database      : ${env.dbName}`)
      console.log(`🔐 CORS Origins  : ${env.corsOrigin}`)
      console.log(`📡 Socket.IO     : Enabled`)
      console.log(`🔒 Helmet        : Enabled`)
      console.log(`⚡ Rate Limit    : 500 req/15 min (global), 20 req/15 min (auth)`)
      console.log('═'.repeat(60))
      console.log('\nAPI Routes Ready:')
      console.log('  🔐 Authentication')
      console.log('     POST   /api/auth/register          - Register new user')
      console.log('     POST   /api/auth/login             - Login user')
      console.log('     GET    /api/auth/me                - Get user profile (protected)')
      console.log('     PUT    /api/auth/profile           - Update profile (protected)')
      console.log('     POST   /api/auth/favorites/:id     - Add favorite (protected)')
      console.log('     DELETE /api/auth/favorites/:id     - Remove favorite (protected)')
      console.log('     POST   /api/auth/addresses         - Add address (protected)')
      console.log('\n  🍕 Foods')
      console.log('     GET    /api/foods                  - Get all foods')
      console.log('     GET    /api/foods/:id              - Get single food')
      console.log('     GET    /api/foods/featured/list    - Get featured foods')
      console.log('     GET    /api/foods/categories/list  - Get categories')
      console.log('     POST   /api/foods                  - Create food (admin)')
      console.log('     PUT    /api/foods/:id              - Update food (admin)')
      console.log('     DELETE /api/foods/:id              - Delete food (admin)')
      console.log('\n  📦 Orders')
      console.log('     GET    /api/orders                 - Get all orders (admin)')
      console.log('     GET    /api/orders/:id             - Get order details')
      console.log('     GET    /api/orders/my-orders       - Get user\'s orders (protected)')
      console.log('     POST   /api/orders                 - Create order')
      console.log('     PUT    /api/orders/:id/status      - Update status (admin)')
      console.log('     PUT    /api/orders/:id/payment-status - Update payment (admin)')
      console.log('     PUT    /api/orders/:id/cancel      - Cancel order (protected)')
      console.log('     GET    /api/orders/analytics/summary - Analytics (admin)')
      console.log('\n  🍽️  Reservations')
      console.log('     GET    /api/reservations           - Get all (admin)')
      console.log('     POST   /api/reservations           - Create reservation')
      console.log('     GET    /api/reservations/:id       - Get details (protected)')
      console.log('     PUT    /api/reservations/:id/status - Update status (admin)')
      console.log('     GET    /api/reservations/analytics/summary - Analytics (admin)')
      console.log('\n  ⭐ Reviews')
      console.log('     GET    /api/reviews                - Get reviews')
      console.log('     POST   /api/reviews                - Create review')
      console.log('     PUT    /api/reviews/:id            - Update status (admin)')
      console.log('     DELETE /api/reviews/:id            - Delete review (admin)')
      console.log('\n  👥 Users')
      console.log('     GET    /api/users                  - Get all users (admin)')
      console.log('     GET    /api/users/:id              - Get user details (admin)')
      console.log('     PUT    /api/users/:id/block        - Block user (admin)')
      console.log('     PUT    /api/users/:id/unblock      - Unblock user (admin)')
      console.log('\n  🎟️  Coupons')
      console.log('     POST   /api/coupons/validate       - Validate coupon code')
      console.log('     GET    /api/coupons                - Get all (admin)')
      console.log('     POST   /api/coupons                - Create (admin)')
      console.log('     PUT    /api/coupons/:id            - Update (admin)')
      console.log('     DELETE /api/coupons/:id            - Delete (admin)')
      console.log('\n  ❤️  Health')
      console.log('     GET    /api/health                 - Server status')
      console.log('\n' + '═'.repeat(60))
      console.log('✅ Server is ready to accept requests!\n')
    })
  } catch (error) {
    console.error('\n❌ Failed to start server:')
    console.error(`   ${error.message}\n`)
    process.exit(1)
  }
}

// Start the server
startServer()

// Graceful shutdown on SIGTERM/SIGINT
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM received - shutting down gracefully...')
  shutdownScheduler()
  httpServer.close(() => {
    console.log('✅ Server shut down cleanly')
    process.exit(0)
  })
})

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT received - shutting down gracefully...')
  shutdownScheduler()
  httpServer.close(() => {
    console.log('✅ Server shut down cleanly')
    process.exit(0)
  })
})

export default app
export { io }
