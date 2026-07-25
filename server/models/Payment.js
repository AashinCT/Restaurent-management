import mongoose from 'mongoose'

/**
 * Payment Model
 * 
 * PURPOSE: Comprehensive transaction tracking for financial auditing and reconciliation.
 * Separates payment records from order records for flexible payment-order relationships.
 * 
 * WHY THIS STRUCTURE:
 * - orderId: Links payment to specific order
 * - userId: Links payment to user account for reconciliation
 * - amount: Exact amount paid (may differ from order.total if refunded)
 * - currency: Support for multi-currency operations
 * - paymentMethod: Track payment type for analysis and fraud detection
 * - transactionId: External gateway reference for disputes
 * - status: Complete transaction lifecycle tracking
 * - gatewayResponse: Store full gateway response for debugging
 * - refundId: Track refund transactions
 * - Indexes: Enable financial queries and auditing
 */

const paymentSchema = new mongoose.Schema({
  // References
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    index: true // Index for payment by order lookup
  },
  
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    index: true // Index for user payment history
  },
  
  // Payment Amount
  amount: {
    type: Number,
    required: true,
    min: 0
    // Exact amount paid
  },
  
  currency: {
    type: String,
    default: 'INR',
    enum: ['INR', 'USD', 'EUR'] // Add more as needed
  },
  
  // Payment Method
  paymentMethod: {
    type: String,
    enum: ['Credit Card', 'Debit Card', 'Cash', 'Online Wallet', 'UPI', 'Net Banking'],
    required: true
  },
  
  // Payment Gateway Information
  gatewayName: {
    type: String,
    enum: ['Razorpay', 'PayPal', 'Stripe', 'Manual'],
    default: 'Manual'
    // Which payment processor handled this transaction
  },
  
  transactionId: {
    type: String,
    default: '',
    index: true // Index for gateway transaction lookup
  },
  
  // Status
  status: {
    type: String,
    enum: ['Initiated', 'Pending', 'Completed', 'Failed', 'Refunded', 'Cancelled'],
    default: 'Initiated',
    index: true // Index for payment status reports
  },
  
  // Card/Payment Details (partially masked for security)
  cardDetails: {
    last4Digits: String,
    cardBrand: String, // e.g., "Visa", "MasterCard"
    expiryMonth: Number,
    expiryYear: Number
    // Never store full card number
  },
  
  // Refund Information
  refundStatus: {
    type: String,
    enum: ['None', 'Initiated', 'Pending', 'Completed', 'Failed'],
    default: 'None'
  },
  
  refundId: {
    type: String,
    default: ''
    // External refund transaction ID
  },
  
  refundAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  
  refundReason: {
    type: String,
    default: ''
  },
  
  refundInitiatedAt: Date,
  refundCompletedAt: Date,
  
  // Gateway Response (full response for debugging)
  gatewayResponse: {
    type: String,
    default: ''
    // JSON stringified response from payment gateway
  },
  
  errorMessage: {
    type: String,
    default: ''
    // Error message if payment failed
  },
  
  // Additional Information
  ipAddress: String,
  userAgent: String,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // Index for date-range queries
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// ── Compound Indexes ─────────────────────────────────────
// Used for: User payment history with status
paymentSchema.index({ userId: 1, status: 1, createdAt: -1 })

// Used for: Financial reconciliation reports
paymentSchema.index({ gatewayName: 1, status: 1, createdAt: -1 })

// Used for: Refund tracking
paymentSchema.index({ refundStatus: 1, refundInitiatedAt: 1 })

// Used for: Payment gateway transaction lookup
paymentSchema.index({ gatewayName: 1, transactionId: 1 })

export default mongoose.model('Payment', paymentSchema)
