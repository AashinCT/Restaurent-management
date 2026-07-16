import express from 'express'
import Reservation from '../models/Reservation.js'
import { verifyToken, adminOnly, customerOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all reservations (admin only)
router.get('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status, dateFrom, dateTo } = req.query
    let query = {}

    if (status && status !== 'all') {
      query.status = status
    }

    if (dateFrom || dateTo) {
      query.date = {}
      if (dateFrom) query.date.$gte = new Date(dateFrom)
      if (dateTo) query.date.$lte = new Date(dateTo)
    }

    const reservations = await Reservation.find(query).sort({ date: 1 })

    // Calculate statistics
    const stats = {
      total: reservations.length,
      totalGuests: reservations.reduce((sum, res) => sum + res.numberOfGuests, 0),
      statusCounts: {
        pending: reservations.filter(r => r.status === 'Pending').length,
        confirmed: reservations.filter(r => r.status === 'Confirmed').length,
        cancelled: reservations.filter(r => r.status === 'Cancelled').length,
        completed: reservations.filter(r => r.status === 'Completed').length
      }
    }

    res.json({
      success: true,
      reservations,
      stats
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user's reservations (customer)
router.get('/my-reservations', verifyToken, customerOnly, async (req, res) => {
  try {
    const reservations = await Reservation.find({ 'customer.email': req.user.email })
      .sort({ date: -1 })

    res.json({
      success: true,
      reservations
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get available time slots for a date
router.get('/available-slots/:date', async (req, res) => {
  try {
    const date = new Date(req.params.date)
    
    // Get all reservations for that date
    const dayStart = new Date(date)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(date)
    dayEnd.setHours(23, 59, 59, 999)

    const reservations = await Reservation.find({
      date: { $gte: dayStart, $lte: dayEnd },
      status: { $ne: 'Cancelled' }
    })

    // Define available time slots (assuming restaurant opens 11 AM to 10 PM)
    const timeSlots = [
      '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
      '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
      '21:00', '21:30', '22:00'
    ]

    // Mark booked slots (assuming each reservation takes 1 hour slot)
    const bookedSlots = reservations.map(r => r.time)
    const availableSlots = timeSlots.filter(slot => !bookedSlots.includes(slot))

    res.json({
      success: true,
      date: req.params.date,
      availableSlots,
      bookedSlots
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single reservation
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' })
    }

    res.json({
      success: true,
      reservation
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create new reservation
router.post('/', async (req, res) => {
  try {
    const { customer, date, time, numberOfGuests, tableNumber, specialRequests, occasion } = req.body

    // Validate required fields
    if (!customer || !date || !time || !numberOfGuests) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // Check if slot is available
    const dayStart = new Date(date)
    dayStart.setHours(0, 0, 0, 0)
    const dayEnd = new Date(date)
    dayEnd.setHours(23, 59, 59, 999)

    const existingReservation = await Reservation.findOne({
      date: { $gte: dayStart, $lte: dayEnd },
      time: time,
      status: { $ne: 'Cancelled' }
    })

    if (existingReservation) {
      return res.status(400).json({ error: 'This time slot is already booked' })
    }

    const reservation = new Reservation({
      customer,
      date: new Date(date),
      time,
      numberOfGuests,
      tableNumber,
      specialRequests,
      occasion,
      status: 'Pending'
    })

    await reservation.save()

    res.status(201).json({
      success: true,
      message: 'Reservation created successfully',
      reservation
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update reservation
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { date, time, numberOfGuests, specialRequests, status } = req.body

    // If date/time is being changed, check availability
    if (date || time) {
      const reservation = await Reservation.findById(req.params.id)
      
      const checkDate = new Date(date || reservation.date)
      const checkTime = time || reservation.time
      
      const dayStart = new Date(checkDate)
      dayStart.setHours(0, 0, 0, 0)
      const dayEnd = new Date(checkDate)
      dayEnd.setHours(23, 59, 59, 999)

      const existingReservation = await Reservation.findOne({
        _id: { $ne: req.params.id },
        date: { $gte: dayStart, $lte: dayEnd },
        time: checkTime,
        status: { $ne: 'Cancelled' }
      })

      if (existingReservation) {
        return res.status(400).json({ error: 'This time slot is already booked' })
      }
    }

    const updateData = {
      ...(date && { date: new Date(date) }),
      ...(time && { time }),
      ...(numberOfGuests && { numberOfGuests }),
      ...(specialRequests && { specialRequests }),
      ...(status && { status }),
      updatedAt: new Date()
    }

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' })
    }

    res.json({
      success: true,
      message: 'Reservation updated successfully',
      reservation
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Cancel reservation
router.put('/:id/cancel', verifyToken, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' })
    }

    if (reservation.status === 'Cancelled') {
      return res.status(400).json({ error: 'Reservation is already cancelled' })
    }

    reservation.status = 'Cancelled'
    reservation.updatedAt = new Date()
    await reservation.save()

    res.json({
      success: true,
      message: 'Reservation cancelled successfully',
      reservation
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update reservation status (admin only)
router.put('/:id/status', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status } = req.body

    if (!status) {
      return res.status(400).json({ error: 'Status is required' })
    }

    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    )

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' })
    }

    res.json({
      success: true,
      message: 'Reservation status updated',
      reservation
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get reservation analytics
router.get('/analytics/summary', verifyToken, adminOnly, async (req, res) => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

    const totalReservations = await Reservation.countDocuments()
    const recentReservations = await Reservation.countDocuments({ createdAt: { $gte: thirtyDaysAgo } })
    
    const totalGuests = await Reservation.aggregate([
      { $group: { _id: null, total: { $sum: '$numberOfGuests' } } }
    ])

    const recentGuests = await Reservation.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      { $group: { _id: null, total: { $sum: '$numberOfGuests' } } }
    ])

    res.json({
      success: true,
      analytics: {
        totalReservations,
        recentReservations,
        totalGuests: totalGuests[0]?.total || 0,
        recentGuests: recentGuests[0]?.total || 0,
        averageGuestsPerReservation: totalReservations > 0 ? (totalGuests[0]?.total || 0) / totalReservations : 0
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
