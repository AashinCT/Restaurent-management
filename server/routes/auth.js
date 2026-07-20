import express from 'express'
import User from '../models/User.js'
import { generateToken, verifyToken } from '../middleware/auth.js'

const router = express.Router()

// Register User
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body

    // Validate input
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    // Check if user exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use' })
    }

    // Create user
    const user = new User({
      name,
      email,
      password,
      phone,
      role: role || 'customer'
    })

    await user.save()

    // Generate token
    const token = generateToken(user._id, user.role)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Login User
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    // Generate token
    const token = generateToken(user._id, user.role)

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get Current User Profile
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password')
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    res.json({
      success: true,
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update Profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { name, phone, profileImage } = req.body
    const updates = { updatedAt: new Date() }
    if (name) updates.name = name
    if (phone) updates.phone = phone
    if (profileImage) updates.profileImage = profileImage

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      updates,
      { new: true }
    ).select('-password')

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Add Favorite Item
router.post('/favorites/:foodId', verifyToken, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $addToSet: { favoriteItems: req.params.foodId } },
      { new: true }
    )

    res.json({
      success: true,
      message: 'Added to favorites',
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Remove Favorite Item
router.delete('/favorites/:foodId', verifyToken, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $pull: { favoriteItems: req.params.foodId } },
      { new: true }
    )

    res.json({
      success: true,
      message: 'Removed from favorites',
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Add Delivery Address
router.post('/addresses', verifyToken, async (req, res) => {
  try {
    const { label, street, city, state, zipCode, isDefault } = req.body

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        $push: {
          addresses: { label, street, city, state, zipCode, isDefault }
        }
      },
      { new: true }
    )

    res.json({
      success: true,
      message: 'Address added successfully',
      user
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
