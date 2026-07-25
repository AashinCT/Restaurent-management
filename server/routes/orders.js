import express from 'express'
import Order from '../models/Order.js'
import User from '../models/User.js'
import { verifyToken, adminOnly, customerOnly } from '../middleware/auth.js'

const router = express.Router()

// Get all orders (admin only)
router.get('/', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status, dateFrom, dateTo } = req.query
    let query = {}

    // Filter by status
    if (status && status !== 'all') {
      query.status = status
    }

    // Filter by date range
    if (dateFrom || dateTo) {
      query.createdAt = {}
      if (dateFrom) query.createdAt.$gte = new Date(dateFrom)
      if (dateTo) query.createdAt.$lte = new Date(dateTo)
    }

    const orders = await Order.find(query)
      .populate('items.foodId')
      .sort({ createdAt: -1 })

    // Calculate statistics
    const stats = {
      total: orders.length,
      totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
      statusCounts: {
        pending: orders.filter(o => o.status === 'Pending').length,
        confirmed: orders.filter(o => o.status === 'Confirmed').length,
        preparing: orders.filter(o => o.status === 'Preparing').length,
        completed: orders.filter(o => o.status === 'Delivered').length,
        cancelled: orders.filter(o => o.status === 'Cancelled').length
      }
    }

    res.json({
      success: true,
      data: {
        orders,
        stats
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user's orders (any authenticated user)
router.get('/my-orders', verifyToken, async (req, res) => {
  try {
    // Look up the user's email from DB so we can match orders
    const User = (await import('../models/User.js')).default
    const user = await User.findById(req.user.userId).select('email')
    if (!user) return res.status(404).json({ error: 'User not found' })

    const orders = await Order.find({ 'customer.email': user.email })
      .populate('items.foodId')
      .sort({ createdAt: -1 })

    res.json({ success: true, data: { orders } })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single order
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.foodId')

    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    res.json({
      success: true,
      data: {
        order
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create new order
router.post('/', async (req, res) => {
  try {
    const { customer, items, subtotal, tax, deliveryCharge, paymentMethod, deliveryType, specialInstructions } = req.body

    // Validate required fields
    if (!customer || !items || items.length === 0 || !subtotal) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const order = new Order({
      customer,
      items,
      subtotal,
      tax: tax || 0,
      deliveryCharge: deliveryCharge || 5,
      total: subtotal + (tax || 0) + (deliveryCharge || 5),
      paymentMethod,
      deliveryType,
      specialInstructions,
      estimatedDeliveryTime: new Date(Date.now() + 30 * 60000) // 30 minutes from now
    })

    await order.save()
    await order.populate('items.foodId')

    // Update user loyalty points if customer email provided
    if (customer.email) {
      const user = await User.findOne({ email: customer.email })
      if (user) {
        user.totalOrders = (user.totalOrders || 0) + 1
        user.totalSpent = (user.totalSpent || 0) + order.total
        user.loyaltyPoints = (user.loyaltyPoints || 0) + Math.floor(order.total)
        await user.save()
      }
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: {
        order
      }
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update order status  – emits socket event so customer sees live update
router.put('/:id/status', verifyToken, adminOnly, async (req, res) => {
  try {
    const { status } = req.body
    if (!status) return res.status(400).json({ error: 'Status is required' })

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    ).populate('items.foodId')

    if (!order) return res.status(404).json({ error: 'Order not found' })

    // Emit real-time update to the customer's order room
    const io = req.app.get('io')
    if (io) {
      io.to(`order-${order._id}`).emit('order-status-updated', {
        orderId: order._id.toString(),
        status: order.status,
        updatedAt: order.updatedAt,
      })
      // Also notify admin room
      io.to('admin-room').emit('order-updated', { orderId: order._id, status: order.status })
    }

    res.json({ success: true, message: 'Order status updated', data: { order } })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update order payment status
router.put('/:id/payment-status', verifyToken, adminOnly, async (req, res) => {
  try {
    const { paymentStatus } = req.body

    if (!paymentStatus) {
      return res.status(400).json({ error: 'Payment status is required' })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus, updatedAt: new Date() },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    res.json({
      success: true,
      message: 'Payment status updated',
      data: {
        order
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Cancel order
router.put('/:id/cancel', verifyToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)

    if (!order) {
      return res.status(404).json({ error: 'Order not found' })
    }

    // Can only cancel pending or confirmed orders
    if (!['Pending', 'Confirmed'].includes(order.status)) {
      return res.status(400).json({ error: 'Cannot cancel this order' })
    }

    order.status = 'Cancelled'
    order.updatedAt = new Date()
    await order.save()

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: {
        order
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get order analytics
router.get('/analytics/summary', verifyToken, adminOnly, async (req, res) => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)

    const totalOrders = await Order.countDocuments()
    const recentOrders = await Order.countDocuments({ createdAt: { $gte: thirtyDaysAgo } })
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$total' } } }
    ])
    const recentRevenue = await Order.aggregate([
      { $match: { createdAt: { $gte: thirtyDaysAgo } } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ])

    res.json({
      success: true,
      data: {
        analytics: {
          totalOrders,
          recentOrders,
          totalRevenue: totalRevenue[0]?.total || 0,
          recentRevenue: recentRevenue[0]?.total || 0,
          averageOrderValue: totalOrders > 0 ? (totalRevenue[0]?.total || 0) / totalOrders : 0
        }
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
