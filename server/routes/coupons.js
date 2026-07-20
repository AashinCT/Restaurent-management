import express from 'express'
import Coupon from '../models/Coupon.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// ── Public: validate a coupon code ───────────────────────
router.post('/validate', async (req, res) => {
  try {
    const { code, amount, email } = req.body
    if (!code) return res.status(400).json({ error: 'Coupon code is required' })

    const coupon = await Coupon.findOne({ code: code.trim().toUpperCase() })

    if (!coupon)          return res.status(404).json({ valid: false, error: 'Invalid coupon code' })
    if (!coupon.active)   return res.status(400).json({ valid: false, error: 'This coupon is inactive' })
    if (new Date() > coupon.expiry)
      return res.status(400).json({ valid: false, error: 'This coupon has expired' })
    if (coupon.minOrder > 0 && amount < coupon.minOrder)
      return res.status(400).json({ valid: false, error: `Minimum order amount is ₹${coupon.minOrder}` })
    if (email && coupon.usedBy.includes(email))
      return res.status(400).json({ valid: false, error: 'You have already used this coupon' })

    // Calculate discount
    let discountAmount = coupon.type === 'percent'
      ? Math.floor((amount * coupon.discount) / 100)
      : coupon.discount

    if (coupon.maxDiscount > 0) {
      discountAmount = Math.min(discountAmount, coupon.maxDiscount)
    }

    res.json({
      valid: true,
      code: coupon.code,
      discount: discountAmount,
      type: coupon.type,
      description: coupon.description,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Admin: get all coupons ────────────────────────────────
router.get('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 })
    res.json({ success: true, coupons })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Admin: create coupon ──────────────────────────────────
router.post('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const coupon = new Coupon(req.body)
    await coupon.save()
    res.status(201).json({ success: true, coupon })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── Admin: update coupon ──────────────────────────────────
router.put('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!coupon) return res.status(404).json({ error: 'Coupon not found' })
    res.json({ success: true, coupon })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── Admin: delete coupon ──────────────────────────────────
router.delete('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndDelete(req.params.id)
    if (!coupon) return res.status(404).json({ error: 'Coupon not found' })
    res.json({ success: true, message: 'Coupon deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
