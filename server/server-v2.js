import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'
import multer from 'multer'
import { connectDB } from './db.js'
import Food from './models/Food.js'
import Order from './models/Order.js'
import Reservation from './models/Reservation.js'
import Review from './models/Review.js'
import User from './models/User.js'

// Import routes
import authRoutes from './routes/auth.js'
import foodRoutes from './routes/foods.js'
import orderRoutes from './routes/orders.js'
import reservationRoutes from './routes/reservations.js'
import reviewRoutes from './routes/reviews.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}))
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// Setup multer for file uploads
const uploadDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|webp/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)

    if (mimetype && extname) {
      return cb(null, true)
    } else {
      cb(new Error('Only image and document files are allowed'))
    }
  }
})

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'RestaurantHub Server is running',
    timestamp: new Date().toISOString()
  })
})

// File Upload Routes
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' })
  }

  res.json({
    success: true,
    message: 'File uploaded successfully',
    file: {
      filename: req.file.filename,
      originalname: req.file.originalname,
      path: `/uploads/${req.file.filename}`,
      size: req.file.size,
      mimetype: req.file.mimetype
    }
  })
})

app.post('/api/upload-multiple', upload.array('files', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No files uploaded' })
  }

  const files = req.files.map(file => ({
    filename: file.filename,
    originalname: file.originalname,
    path: `/uploads/${file.filename}`,
    size: file.size,
    mimetype: file.mimetype
  }))

  res.json({
    success: true,
    message: `${files.length} files uploaded successfully`,
    files: files
  })
})

// Get file list
app.get('/api/files', (req, res) => {
  try {
    const files = fs.readdirSync(uploadDir).map(filename => ({
      filename: filename,
      path: `/uploads/${filename}`,
      size: fs.statSync(path.join(uploadDir, filename)).size
    }))

    res.json({
      success: true,
      files: files
    })
  } catch (error) {
    res.status(500).json({ error: 'Failed to list files' })
  }
})

// Delete file
app.delete('/api/files/:filename', (req, res) => {
  try {
    const filepath = path.join(uploadDir, req.params.filename)

    // Security: prevent directory traversal
    if (!filepath.startsWith(uploadDir)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath)
      res.json({ success: true, message: 'File deleted successfully' })
    } else {
      res.status(404).json({ error: 'File not found' })
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete file' })
  }
})

// Serve uploaded files
app.use('/uploads', express.static(uploadDir))

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/foods', foodRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/reservations', reservationRoutes)
app.use('/api/reviews', reviewRoutes)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: err.message || 'Internal server error' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

// Start server
app.listen(PORT, async () => {
  // Connect to MongoDB
  await connectDB()

  console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`)
  console.log(`🚀 RestaurantHub Server v2 (Enhanced)`)
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`)
  console.log(`📍 Server running on: http://localhost:${PORT}`)
  console.log(`📂 Upload directory: ${uploadDir}`)
  console.log(`🔗 API ready at: http://localhost:${PORT}/api`)
  console.log(`📦 Database: Connected to MongoDB`)
  console.log(`🔐 JWT Authentication: Enabled`)
  console.log(`📡 CORS Origin: ${process.env.CORS_ORIGIN || 'http://localhost:5173'}`)
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`)
  console.log(`Available Routes:`)
  console.log(`  🔐 POST   /api/auth/register`)
  console.log(`  🔐 POST   /api/auth/login`)
  console.log(`  🔐 GET    /api/auth/me`)
  console.log(`  🍽️  GET    /api/foods`)
  console.log(`  🍽️  POST   /api/foods (admin)`)
  console.log(`  📦 GET    /api/orders`)
  console.log(`  📦 POST   /api/orders`)
  console.log(`  📦 PUT    /api/orders/:id`)
  console.log(`  📅 GET    /api/reservations`)
  console.log(`  📅 POST   /api/reservations`)
  console.log(`  📅 GET    /api/reservations/available-slots/:date`)
  console.log(`  ⭐ GET    /api/reviews`)
  console.log(`  ⭐ POST   /api/reviews`)
  console.log(`  ⭐ PUT    /api/reviews/:id`)
  console.log(`  📤 POST   /api/upload`)
  console.log(`  📊 GET    /api/orders/analytics/summary (admin)`)
  console.log(`  📊 GET    /api/reservations/analytics/summary (admin)`)
  console.log(`\n`)
})

export default app
