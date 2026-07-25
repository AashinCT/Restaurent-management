import express from 'express'
import Food from '../models/Food.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// ── IMPORTANT: Named sub-routes MUST come before /:id ─────

// GET /foods/featured/list  →  top-rated featured items
router.get('/featured/list', async (req, res) => {
  try {
    const featured = await Food.find({ isAvailable: true, isFeatured: true })
      .sort({ rating: -1 })
      .limit(12)

    // Fallback: if no items marked featured, just return top-rated
    if (featured.length === 0) {
      const fallback = await Food.find({ isAvailable: true }).sort({ rating: -1 }).limit(12)
      return res.json(fallback)
    }

    res.json(featured)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /foods/categories/list  →  distinct category list
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Food.distinct('category')
    res.json({ categories })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /foods  →  paginated list ─────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, search, sortBy, page = 1, limit = 50, showAll } = req.query

    // Admin can request all items (including unavailable)
    const query = showAll === 'true' ? {} : { isAvailable: true }

    if (category && category !== 'all' && category !== 'All') {
      query.category = category
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ]
    }

    let sortObj = { rating: -1 }
    if (sortBy === 'price-low')  sortObj = { price:  1 }
    if (sortBy === 'price-high') sortObj = { price: -1 }
    if (sortBy === 'newest')     sortObj = { createdAt: -1 }
    if (sortBy === 'name')       sortObj = { name: 1 }

    const skip = (Number(page) - 1) * Number(limit)
    const total = await Food.countDocuments(query)
    const foods = await Food.find(query).sort(sortObj).skip(skip).limit(Number(limit))

    res.json({ 
      success: true, 
      data: { 
        foods, 
        total, 
        page: Number(page), 
        pages: Math.ceil(total / Number(limit)) 
      } 
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── GET /foods/:id  →  single item ────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id)
    if (!food) return res.status(404).json({ success: false, error: { message: 'Food not found', statusCode: 404 } })
    res.json({ success: true, data: { food } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── POST /foods  →  create (admin) ────────────────────────
router.post('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const food = new Food(req.body)
    await food.save()
    res.status(201).json({ success: true, data: { food } })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── PUT /foods/:id  →  update (admin) ─────────────────────
router.put('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    )
    if (!food) return res.status(404).json({ success: false, error: { message: 'Food not found', statusCode: 404 } })
    res.json({ success: true, data: { food } })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── DELETE /foods/:id  →  delete (admin) ──────────────────
router.delete('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id)
    if (!food) return res.status(404).json({ success: false, error: { message: 'Food not found', statusCode: 404 } })
    res.json({ success: true, message: 'Food deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
