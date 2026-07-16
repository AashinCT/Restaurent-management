import express from 'express'
import Review from '../models/Review.js'
import Food from '../models/Food.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all approved reviews
router.get('/', async (req, res) => {
  try {
    const { foodId, sortBy } = req.query
    let query = { isApproved: true }

    if (foodId) {
      query.food = foodId
    }

    let reviews = Review.find(query)
      .populate('food', 'name image')
      .populate('user', 'name profileImage')

    // Sort options
    switch (sortBy) {
      case 'recent':
        reviews = reviews.sort({ createdAt: -1 })
        break
      case 'helpful':
        reviews = reviews.sort({ helpfulCount: -1 })
        break
      case 'rating-high':
        reviews = reviews.sort({ rating: -1 })
        break
      case 'rating-low':
        reviews = reviews.sort({ rating: 1 })
        break
      default:
        reviews = reviews.sort({ createdAt: -1 })
    }

    const result = await reviews.limit(50)

    res.json({
      success: true,
      reviews: result
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get reviews for specific food
router.get('/food/:foodId', async (req, res) => {
  try {
    const reviews = await Review.find({
      food: req.params.foodId,
      isApproved: true
    })
      .populate('user', 'name profileImage')
      .sort({ createdAt: -1 })

    // Calculate statistics
    const stats = {
      totalReviews: reviews.length,
      averageRating: reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0,
      ratingDistribution: {
        5: reviews.filter(r => r.rating === 5).length,
        4: reviews.filter(r => r.rating === 4).length,
        3: reviews.filter(r => r.rating === 3).length,
        2: reviews.filter(r => r.rating === 2).length,
        1: reviews.filter(r => r.rating === 1).length
      }
    }

    res.json({
      success: true,
      reviews,
      stats
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single review
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('food')
      .populate('user', 'name profileImage email')

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    res.json({
      success: true,
      review
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create new review
router.post('/', verifyToken, async (req, res) => {
  try {
    const { foodId, rating, title, comment, images } = req.body

    // Validate required fields
    if (!foodId || !rating || !title || !comment) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' })
    }

    // Check if user already reviewed this food
    const existingReview = await Review.findOne({
      food: foodId,
      user: req.user.userId
    })

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this food' })
    }

    // Verify food exists
    const food = await Food.findById(foodId)
    if (!food) {
      return res.status(404).json({ error: 'Food not found' })
    }

    const review = new Review({
      food: foodId,
      user: req.user.userId,
      rating,
      title,
      comment,
      images: images || [],
      isApproved: false // Reviews need admin approval
    })

    await review.save()
    await review.populate('food', 'name image')
    await review.populate('user', 'name profileImage')

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully. Pending admin approval.',
      review
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update review
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    // Only allow user who created the review to update it
    if (review.user.toString() !== req.user.userId) {
      return res.status(403).json({ error: 'You can only edit your own reviews' })
    }

    const { rating, title, comment, images } = req.body

    if (rating && (rating < 1 || rating > 5)) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' })
    }

    Object.assign(review, {
      ...(rating && { rating }),
      ...(title && { title }),
      ...(comment && { comment }),
      ...(images && { images }),
      updatedAt: new Date()
    })

    await review.save()

    res.json({
      success: true,
      message: 'Review updated successfully',
      review
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Delete review (user or admin)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    // Allow user who created it or admin to delete
    if (review.user.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You can only delete your own reviews' })
    }

    await Review.findByIdAndDelete(req.params.id)

    res.json({
      success: true,
      message: 'Review deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Mark review as helpful
router.put('/:id/helpful', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpfulCount: 1 } },
      { new: true }
    )

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    res.json({
      success: true,
      message: 'Review marked as helpful',
      review
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Mark review as unhelpful
router.put('/:id/unhelpful', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { unhelpfulCount: 1 } },
      { new: true }
    )

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    res.json({
      success: true,
      message: 'Review marked as unhelpful',
      review
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get pending reviews (admin only)
router.get('/admin/pending', verifyToken, adminOnly, async (req, res) => {
  try {
    const pendingReviews = await Review.find({ isApproved: false })
      .populate('food', 'name image')
      .populate('user', 'name email')
      .sort({ createdAt: -1 })

    res.json({
      success: true,
      reviews: pendingReviews,
      count: pendingReviews.length
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Approve review (admin only)
router.put('/admin/:id/approve', verifyToken, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isApproved: true, updatedAt: new Date() },
      { new: true }
    )

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    // Update food rating
    const reviews = await Review.find({ food: review.food, isApproved: true })
    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

    await Food.findByIdAndUpdate(review.food, {
      rating: parseFloat(averageRating.toFixed(1)),
      reviews: reviews.length
    })

    res.json({
      success: true,
      message: 'Review approved successfully',
      review
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Reject/Hide review (admin only)
router.put('/admin/:id/reject', verifyToken, adminOnly, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)

    if (!review) {
      return res.status(404).json({ error: 'Review not found' })
    }

    res.json({
      success: true,
      message: 'Review rejected successfully'
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
