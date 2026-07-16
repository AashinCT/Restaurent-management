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

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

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
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)

    if (mimetype && extname) {
      return cb(null, true)
    } else {
      cb(new Error('Only image and document files are allowed'))
    }
  }
})

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

// File upload endpoint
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

// Multiple file upload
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

// API Routes for Restaurant Data

// Get all foods
app.get('/api/foods', async (req, res) => {
  try {
    const foods = await Food.find({ isAvailable: true })
    res.json(foods)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch foods' })
  }
})

// Get single food
app.get('/api/foods/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id)
    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }
    res.json(food)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch food' })
  }
})

// Create food (admin)
app.post('/api/foods', async (req, res) => {
  try {
    const food = new Food(req.body)
    await food.save()
    res.status(201).json(food)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update food (admin)
app.put('/api/foods/:id', async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    )
    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }
    res.json(food)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete food (admin)
app.delete('/api/foods/:id', async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id)
    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }
    res.json({ message: 'Food deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete food' })
  }
})

// Get all orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().populate('items.foodId')
    res.json(orders)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

// Create order
app.post('/api/orders', async (req, res) => {
  try {
    const order = new Order(req.body)
    await order.save()
    res.status(201).json(order)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Get order by ID
app.get('/api/orders/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.foodId')
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' })
  }
})

// Update order status
app.put('/api/orders/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    )
    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }
    res.json(order)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Get all reservations
app.get('/api/reservations', async (req, res) => {
  try {
    const reservations = await Reservation.find()
    res.json(reservations)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reservations' })
  }
})

// Create reservation
app.post('/api/reservations', async (req, res) => {
  try {
    const reservation = new Reservation(req.body)
    await reservation.save()
    res.status(201).json(reservation)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Get reservation by ID
app.get('/api/reservations/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' })
    }
    res.json(reservation)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reservation' })
  }
})

// Update reservation
app.put('/api/reservations/:id', async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    )
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' })
    }
    res.json(reservation)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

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
  console.log(`🚀 RestaurantHub File Server`)
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`)
  console.log(`📍 Server running on: http://localhost:${PORT}`)
  console.log(`📂 Upload directory: ${uploadDir}`)
  console.log(`🔗 API ready at: http://localhost:${PORT}/api`)
  console.log(`📤 File uploads at: http://localhost:${PORT}/api/upload`)
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`)
})
