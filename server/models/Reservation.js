import mongoose from 'mongoose'

/**
 * Reservation Model
 * 
 * PURPOSE: Track restaurant table reservations for dine-in service.
 * 
 * WHY THIS STRUCTURE:
 * - userId: Link to user account for authenticated reservations
 * - reservationDate: Actual date (stored as Date object for range queries)
 * - reservationTime: Time slot (e.g., "19:30")
 * - guests: Number of people (min 1, max 30)
 * - status: Workflow tracking (Pending → Approved/Confirmed → Completed/Cancelled)
 * - isActive/deletedAt: Soft delete for historical records
 * - Indexes: Enable quick lookup and calendar-based queries
 */

const reservationSchema = new mongoose.Schema({
  // User Reference
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    index: true // Index for user's reservations
  },
  
  // Customer Information
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  
  phone: {
    type: String,
    required: true,
    match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit phone number']
  },
  
  // Reservation Details
  reservationDate: {
    type: Date,
    required: true,
    index: true // Index for date-based queries (find reservations for a specific date)
  },
  
  reservationTime: {
    type: String,
    required: true
    // Format: "HH:MM" (e.g., "19:30")
  },
  
  guests: {
    type: Number,
    required: true,
    min: 1,
    max: 30
  },
  
  // Additional Information
  occasion: {
    type: String,
    default: ''
    // e.g., "Birthday", "Anniversary", "Business Dinner"
  },
  
  seating: {
    type: String,
    enum: ['Indoor', 'Outdoor', 'Bar', 'Terrace'],
    default: 'Indoor'
  },
  
  specialInstructions: {
    type: String,
    default: '',
    maxlength: 500
  },
  
  // Status Workflow
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Checked In', 'Completed', 'Cancelled', 'No-Show'],
    default: 'Pending',
    index: true // Index for status filtering
  },
  
  // Assignment
  tableNumber: {
    type: String,
    default: ''
  },
  
  checkedInAt: Date,
  checkedOutAt: Date,
  
  // Cancellation Info
  cancellationReason: {
    type: String,
    default: ''
  },
  
  cancelledAt: Date,
  
  // Soft Delete Support
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  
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
// Used for: Get today's/specific date's reservations for staff
reservationSchema.index({ reservationDate: 1, status: 1 })

// Used for: User's reservation history
reservationSchema.index({ userId: 1, reservationDate: -1 })

// Used for: Find upcoming reservations
reservationSchema.index({ reservationDate: 1, reservationTime: 1, status: 1 })

// Used for: Soft delete queries
reservationSchema.index({ isActive: 1, deletedAt: 1 })

export default mongoose.model('Reservation', reservationSchema)
