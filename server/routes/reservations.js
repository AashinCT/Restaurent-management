import express from 'express'
import Reservation from '../models/Reservation.js'
import { verifyToken, adminOnly } from '../middleware/auth.js'

const router = express.Router()

// ── Admin: Get all reservations ───────────────────────────
router.get('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status } = req.query
    const query = {}
    if (status && status !== 'all') query.status = status

    const reservations = await Reservation.find(query).sort({ createdAt: -1 })

    const stats = {
      total: reservations.length,
      pending:   reservations.filter(r => r.status === 'Pending').length,
      approved:  reservations.filter(r => r.status === 'Approved').length,
      rejected:  reservations.filter(r => r.status === 'Rejected').length,
      completed: reservations.filter(r => r.status === 'Completed').length,
    }

    res.json({ success: true, reservations, stats })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Public: Create reservation ────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, reservationDate, reservationTime, guests, occasion, seating, specialInstructions } = req.body

    if (!name || !email || !phone || !reservationDate || !reservationTime || !guests) {
      return res.status(400).json({ error: 'Name, email, phone, reservationDate, reservationTime, and guests are required' })
    }

    const reservation = new Reservation({
      name,
      email,
      phone,
      reservationDate: new Date(reservationDate),
      reservationTime,
      guests: Number(guests),
      occasion: occasion || '',
      seating: seating || 'Indoor',
      specialInstructions: specialInstructions || '',
      status: 'Pending',
    })

    await reservation.save()
    res.status(201).json({ success: true, message: 'Reservation submitted successfully', reservation })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// ── Get single reservation ────────────────────────────────
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' })
    res.json({ success: true, reservation })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Admin: Update status ──────────────────────────────────
router.put('/:id/status', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status } = req.body
    if (!status) return res.status(400).json({ error: 'Status is required' })

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    )
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' })

    res.json({ success: true, message: 'Status updated', reservation })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Admin: Update any field ────────────────────────────────
router.put('/:id', verifyToken, adminOnly, async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    )
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' })
    res.json({ success: true, reservation })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// ── Admin: Analytics summary ──────────────────────────────
router.get('/analytics/summary', verifyToken, adminOnly, async (req, res) => {
  try {
    const total = await Reservation.countDocuments()
    const pending = await Reservation.countDocuments({ status: 'Pending' })
    const approved = await Reservation.countDocuments({ status: 'Approved' })
    const thisMonth = await Reservation.countDocuments({
      createdAt: { $gte: new Date(new Date().setDate(1)) },
    })

    res.json({ success: true, analytics: { total, pending, approved, thisMonth } })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
