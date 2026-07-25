import mongoose from 'mongoose'

/**
 * Notification Model
 * 
 * PURPOSE: Track all notifications sent to users (order updates, promotions, reminders).
 * Enables user communication history and analytics.
 * 
 * WHY THIS STRUCTURE:
 * - userId: Recipient of notification
 * - type: Category for filtering (order, promotion, alert, etc.)
 * - title/message: Notification content
 * - metadata: Additional context (e.g., orderId for order updates)
 * - isRead: Track engagement
 * - channels: Support multi-channel delivery (email, SMS, push)
 * - deliveryStatus: Track delivery success
 * - Indexes: Enable quick lookup and filtering
 */

const notificationSchema = new mongoose.Schema({
  // Recipient
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true // Index for user notifications
  },
  
  // Notification Type
  type: {
    type: String,
    enum: [
      'order_placed',
      'order_confirmed',
      'order_preparing',
      'order_ready',
      'order_out_for_delivery',
      'order_delivered',
      'order_cancelled',
      'payment_received',
      'payment_failed',
      'promotion',
      'offer_reminder',
      'review_request',
      'coupon_expiring',
      'low_loyalty_points',
      'new_item_added',
      'system_alert'
    ],
    required: true,
    index: true // Index for filtering by type
  },
  
  // Content
  title: {
    type: String,
    required: true,
    maxlength: 100
  },
  
  message: {
    type: String,
    required: true,
    maxlength: 500
  },
  
  // Rich Content
  imageUrl: {
    type: String,
    default: ''
  },
  
  actionUrl: {
    type: String,
    default: ''
    // Link to open when notification clicked
  },
  
  // Metadata (context-specific data)
  metadata: {
    orderId: mongoose.Schema.Types.ObjectId,
    foodId: mongoose.Schema.Types.ObjectId,
    offerId: mongoose.Schema.Types.ObjectId,
    reservationId: mongoose.Schema.Types.ObjectId
    // Allows system to link notification to relevant entity
  },
  
  // Read Status
  isRead: {
    type: Boolean,
    default: false,
    index: true // Index for unread count queries
  },
  
  readAt: Date,
  
  // Delivery Channels
  channels: {
    email: {
      status: { type: String, enum: ['pending', 'sent', 'failed'], default: 'pending' },
      sentAt: Date,
      failureReason: String
    },
    sms: {
      status: { type: String, enum: ['pending', 'sent', 'failed'], default: 'pending' },
      sentAt: Date,
      failureReason: String
    },
    push: {
      status: { type: String, enum: ['pending', 'sent', 'failed'], default: 'pending' },
      sentAt: Date,
      failureReason: String
    },
    inApp: {
      status: { type: String, enum: ['pending', 'delivered'], default: 'pending' },
      deliveredAt: Date
    }
  },
  
  // Priority
  priority: {
    type: String,
    enum: ['low', 'normal', 'high', 'urgent'],
    default: 'normal',
    index: true // Index for urgent notification queries
  },
  
  // Expiration
  expiresAt: Date,
    // If notification is time-sensitive, can auto-hide after this time
  
  // User Preferences
  respectUserPreferences: {
    type: Boolean,
    default: true
    // Check user notification settings before sending
  },
  
  // Soft Delete
  deletedAt: Date,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// ── Indexes ──────────────────────────────────────────────
// Used for: User notification center (unread notifications)
notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 })

// Used for: Unread count for badge
notificationSchema.index({ userId: 1, isRead: 1 })

// Used for: Specific notification type queries
notificationSchema.index({ userId: 1, type: 1, createdAt: -1 })

// Used for: Order-related notifications
notificationSchema.index({ 'metadata.orderId': 1, createdAt: -1 })

// Used for: Expired notification cleanup
notificationSchema.index({ expiresAt: 1 })

// Used for: Delivery status tracking
notificationSchema.index({ 'channels.email.status': 1, 'channels.sms.status': 1 })

// Used for: Priority-based queries
notificationSchema.index({ userId: 1, priority: 1, isRead: 1 })

// TTL Index: Auto-delete notifications after 90 days
// Keeps database clean by removing old notifications automatically
notificationSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 90 * 24 * 60 * 60 } // 90 days = 7,776,000 seconds
)

export default mongoose.model('Notification', notificationSchema)
