import express from 'express'
import User from '../models/User.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all users (admin)
router.get('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const { search, page = 1, limit = 50 } = req.query
    const query = {}
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ]
    }
    const users = await User.find(query).select('-password').sort({ createdAt: -1 }).limit(Number(limit)).skip((Number(page) - 1) * Number(limit))
    const total = await User.countDocuments(query)
    res.json({ success: true, users, total })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// Get single user
router.get('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password')
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ success: true, user })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// Block user
router.put('/:id/block', verifyToken, adminOnly, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true }).select('-password')
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ success: true, message: 'User blocked', user })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

// Unblock user
router.put('/:id/unblock', verifyToken, adminOnly, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isActive: true }, { new: true }).select('-password')
    if (!user) return res.status(404).json({ error: 'User not found' })
    res.json({ success: true, message: 'User unblocked', user })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

export default router
