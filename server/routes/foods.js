import express from 'express'
import Food from '../models/Food.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all foods (public)
router.get('/', async (req, res) => {
  try {
    const { category, search, sortBy } = req.query
    let query = { isAvailable: true }

    // Category filter
    if (category && category !== 'all') {
      query.category = category
    }

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    let foods = Food.find(query)

    // Sort options
    switch (sortBy) {
      case 'price-low':
        foods = foods.sort({ price: 1 })
        break
      case 'price-high':
        foods = foods.sort({ price: -1 })
        break
      case 'rating':
        foods = foods.sort({ rating: -1 })
        break
      case 'newest':
        foods = foods.sort({ createdAt: -1 })
        break
      default:
        foods = foods.sort({ rating: -1 })
    }

    const result = await foods.limit(50)
    res.json(result)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single food (public)
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id)
    
    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }

    res.json(food)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get categories (public)
router.get('/categories/list', async (req, res) => {
  try {
    const categories = await Food.distinct('category')
    res.json({ categories })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create food (admin only)
router.post('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const food = new Food(req.body)
    await food.save()

    res.status(201).json({
      success: true,
      message: 'Food item created',
      food
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update food (admin only)
router.put('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    )

    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }

    res.json({
      success: true,
      message: 'Food item updated',
      food
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete food (admin only)
router.delete('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id)

    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }

    res.json({
      success: true,
      message: 'Food item deleted'
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get featured foods (public)
router.get('/featured/list', async (req, res) => {
  try {
    const featured = await Food.find({ isAvailable: true })
      .sort({ rating: -1 })
      .limit(10)

    res.json(featured)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
