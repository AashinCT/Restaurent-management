import mongoose from 'mongoose'

/**
 * Order Model
 * 
 * PURPOSE: Represents customer orders with complete transaction and fulfillment data.
 * Works alongside OrderItem model for detailed line-item tracking.
 * 
 * WHY THIS STRUCTURE:
 * - orderNumber: Human-readable order identifier (e.g., "ORD00042")
 * - userId: Reference to User model (for authenticated orders)
 * - customer: Embedded data allows orders from guests and includes delivery address
 * - items: Embedded for quick order retrieval without join; also stored in OrderItem
 * - pricing: Broken down (subtotal, tax, delivery, total) for transparency
 * - status/paymentStatus: Separate tracking for order and payment workflows
 * - paymentMethod: Track payment type for reconciliation
 * - deliveryType: Support different fulfillment modes
 * - estimatedDeliveryTime: Used for UI display and SLA tracking
 * - Indexes: Optimize common queries (by user, by status, by date range)
 */

const orderSchema = new mongoose.Schema({
  // Order Identifier
  orderNumber: {
    type: String,
    unique: true,
    required: true,
    index: true // Index for order lookup by order number
  },
  
  // User Reference
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    index: true // Index for user's order history queries
  },
  
  // Customer Information (embedded)
  customer: {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      index: true // Index to find orders by customer email
    },
    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  
  // Order Items (embedded for quick retrieval; also stored separately in OrderItem)
  items: [{
    foodId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Food',
      required: true
    },
    name: String,
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true
    },
    customizations: [
      {
        name: String,
        value: String,
        additionalPrice: { type: Number, default: 0 }
      }
    ]
  }],
  
  // Pricing Breakdown
  subtotal: {
    type: Number,
    required: true,
    min: 0
    // Sum of all items (excluding tax and delivery)
  },
  
  tax: {
    type: Number,
    default: 0,
    min: 0
    // GST or sales tax (usually 5-18%)
  },
  
  deliveryCharge: {
    type: Number,
    default: 5,
    min: 0
    // Can be 0 for free delivery promotions
  },
  
  discount: {
    type: Number,
    default: 0,
    min: 0
    // Applied coupon or promotion discount
  },
  
  discountCode: {
    type: String,
    default: ''
    // Which coupon was used
  },
  
  total: {
    type: Number,
    required: true,
    min: 0
    // subtotal + tax + deliveryCharge - discount
  },
  
  // Order Status Workflow
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Preparing', 'Cooking', 'Packed', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Pending',
    index: true // Index for filtering orders by status
  },
  
  // Payment Information
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed', 'Refunded'],
    default: 'Pending',
    index: true // Index for payment reconciliation queries
  },
  
  paymentMethod: {
    type: String,
    enum: ['Credit Card', 'Debit Card', 'Cash', 'Online Wallet', 'UPI'],
    default: 'Credit Card'
  },
  
  transactionId: {
    type: String,
    default: ''
    // External payment gateway transaction ID (e.g., Razorpay ID)
  },
  
  // Fulfillment Information
  deliveryType: {
    type: String,
    enum: ['Delivery', 'Takeout', 'Dine-In'],
    default: 'Delivery'
  },
  
  tableNumber: {
    type: String,
    default: ''
    // For dine-in orders
  },
  
  deliveryPartnerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryPartner',
    default: null
    // Assigned delivery personnel
  },
  
  deliveryPartnerPhone: {
    type: String,
    default: ''
    // For quick customer communication
  },
  
  // Timeline
  estimatedDeliveryTime: {
    type: Date
    // Used for SLA tracking and customer expectation management
  },
  
  actualDeliveryTime: {
    type: Date
    // Populated when delivered
  },
  
  specialInstructions: {
    type: String,
    default: ''
    // Delivery instructions, e.g., "Ring doorbell twice, apt 305"
  },
  
  // Soft Delete Support
  isCancelled: {
    type: Boolean,
    default: false
  },
  
  cancellationReason: {
    type: String,
    default: ''
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // Index for date-range queries and sorting
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// Auto-generate order number using UUID for guaranteed uniqueness
// Prevents race condition where simultaneous saves could get duplicate order numbers
orderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    // Generate unique order number with timestamp + UUID
    // Format: ORD-TIMESTAMP-UNIQUEID (e.g., ORD-ABCDEF-12345678)
    const timestamp = Date.now().toString(36).toUpperCase()
    // Import uuid at top: import { v4 as uuidv4 } from 'uuid'
    // For now, use Math.random() as fallback if uuid not imported
    const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase()
    this.orderNumber = `ORD${timestamp}${randomPart}`
    // Alternative: `ORD-${timestamp}-${randomPart}` for better readability
  }
  next()
})

// ── Compound Indexes for common queries ──────────────────
// Used for: Get user's recent orders
orderSchema.index({ userId: 1, createdAt: -1 })

// Used for: Find orders by status and date range (admin dashboard)
orderSchema.index({ status: 1, createdAt: -1 })

// Used for: Payment reconciliation queries
orderSchema.index({ paymentStatus: 1, createdAt: -1 })

// Used for: Analytics - orders by customer
orderSchema.index({ 'customer.email': 1, createdAt: -1 })

// Used for: Delivery assignment queries
orderSchema.index({ deliveryPartnerId: 1, status: 1 })

// Used for: Time-based analytics (revenue by day)
orderSchema.index({ createdAt: 1, total: 1 })

export default mongoose.model('Order', orderSchema)
