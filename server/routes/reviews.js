import express from 'express'
import Review from '../models/Review.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all reviews (public – approved; admin – all)
router.get('/', async (req, res) => {
  try {
    const { foodId, status } = req.query
    const query = {}
    if (foodId) query.food = foodId
    if (status) query.status = status
    else query.status = 'approved' // default public view

    const reviews = await Review.find(query).sort({ createdAt: -1 }).limit(100)
    res.json({ success: true, reviews })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// Create review (authenticated or guest)
router.post('/', async (req, res) => {
  try {
    const { foodId, rating, comment, customerName } = req.body
    if (!rating || !comment) return res.status(400).json({ error: 'Rating and comment are required' })
    if (rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be 1-5' })

    const review = new Review({
      food: foodId || null,
      customerName: customerName || 'Anonymous',
      rating: Number(rating),
      comment,
      status: 'pending'
    })

    await review.save()
    res.status(201).json({ success: true, message: 'Review submitted. Pending approval.', review })
  } catch (err) { res.status(400).json({ error: err.message }) }
})

// Update review status (admin)
router.put('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status } = req.body
    const review = await Review.findByIdAndUpdate(req.params.id, { status, updatedAt: new Date() }, { new: true })
    if (!review) return res.status(404).json({ error: 'Review not found' })
    res.json({ success: true, message: 'Review updated', review })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// Delete review (admin)
router.delete('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) return res.status(404).json({ error: 'Review not found' })
    res.json({ success: true, message: 'Review deleted' })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

export default router
