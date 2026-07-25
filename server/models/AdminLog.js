import mongoose from 'mongoose'

/**
 * AdminLog Model
 * 
 * PURPOSE: Complete audit trail for all admin actions.
 * Enables accountability, compliance, and troubleshooting.
 * 
 * WHY THIS STRUCTURE:
 * - adminId: Who performed the action
 * - action: Type of action (create, update, delete, etc.)
 * - entityType: What was modified (Food, Order, User, etc.)
 * - entityId: Which specific record
 * - oldValues/newValues: What changed (for audit trail)
 * - ipAddress: Where action came from
 * - userAgent: What client/browser was used
 * - Indexes: Enable searching by admin, date, action type
 */

const adminLogSchema = new mongoose.Schema({
  // Admin Information
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true // Index for tracking admin activities
  },
  
  adminEmail: {
    type: String,
    required: true,
    index: true // Index for quick audit by admin email
  },
  
  // Action Information
  action: {
    type: String,
    enum: [
      'CREATE',
      'UPDATE',
      'DELETE',
      'RESTORE',
      'APPROVE',
      'REJECT',
      'SUSPEND',
      'ACTIVATE',
      'EXPORT',
      'IMPORT',
      'SEND_NOTIFICATION',
      'ASSIGN_DELIVERY',
      'CANCEL_ORDER',
      'REFUND',
      'LOGIN',
      'LOGOUT',
      'CHANGE_PASSWORD',
      'BULK_ACTION'
    ],
    required: true,
    index: true // Index for action type filtering
  },
  
  // Entity Being Modified
  entityType: {
    type: String,
    enum: [
      'User',
      'Food',
      'Category',
      'Order',
      'OrderItem',
      'Payment',
      'Review',
      'Reservation',
      'Coupon',
      'Offer',
      'DeliveryPartner',
      'Notification',
      'Gallery',
      'Inventory'
    ],
    required: true,
    index: true
  },
  
  entityId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null,
    index: true // Index for entity-specific audit trail
  },
  
  entityName: {
    type: String,
    default: ''
    // Human-readable entity name for easier reading (e.g., order number, food name)
  },
  
  // Changes Details
  oldValues: {
    type: mongoose.Schema.Types.Mixed,
    default: null
    // Previous state before update
  },
  
  newValues: {
    type: mongoose.Schema.Types.Mixed,
    default: null
    // New state after update
  },
  
  changedFields: [{
    fieldName: String,
    oldValue: mongoose.Schema.Types.Mixed,
    newValue: mongoose.Schema.Types.Mixed
  }],
  
  // Reason for Action
  reason: {
    type: String,
    default: '',
    maxlength: 500
    // Why was this action taken (e.g., "Wrong price entered")
  },
  
  // Client Information (for security audit)
  ipAddress: {
    type: String,
    default: ''
  },
  
  userAgent: {
    type: String,
    default: ''
  },
  
  // Status & Notes
  status: {
    type: String,
    enum: ['Success', 'Failure', 'Partial'],
    default: 'Success'
  },
  
  errorMessage: {
    type: String,
    default: ''
    // If action failed, what was the error
  },
  
  notes: {
    type: String,
    default: '',
    maxlength: 1000
  },
  
  // Affected Records Count (for bulk operations)
  affectedRecordsCount: {
    type: Number,
    default: 1,
    min: 0
  },
  
  // Request Details (for debugging)
  requestBody: {
    type: String,
    default: ''
    // JSON stringified request payload (sanitized to remove sensitive data)
  },
  
  // Soft Delete Support
  isDeleted: {
    type: Boolean,
    default: false
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // Index for date-range queries
  }
}, { timestamps: false }) // timestamps: false because we only need createdAt

// ── Indexes ──────────────────────────────────────────────
// Used for: Audit trail for specific admin
adminLogSchema.index({ adminId: 1, createdAt: -1 })

// Used for: Track modifications to specific entity
adminLogSchema.index({ entityType: 1, entityId: 1, action: 1, createdAt: -1 })

// Used for: Find all modifications on a date range
adminLogSchema.index({ createdAt: 1, action: 1 })

// Used for: Compliance searches by email
adminLogSchema.index({ adminEmail: 1, action: 1, createdAt: -1 })

// Used for: Failed action investigation
adminLogSchema.index({ status: 1, createdAt: -1 })

// Used for: Suspicious activity detection
adminLogSchema.index({ adminId: 1, action: 1, createdAt: -1 })

// Used for: Bulk operation tracking
adminLogSchema.index({ action: 1, affectedRecordsCount: 1, createdAt: -1 })

// TTL Index: Auto-delete logs older than 1 year for data retention policy
adminLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 365 * 24 * 60 * 60 })

export default mongoose.model('AdminLog', adminLogSchema)
