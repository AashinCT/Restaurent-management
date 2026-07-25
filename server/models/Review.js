import mongoose from 'mongoose'

/**
 * Review Model
 * 
 * PURPOSE: Customer reviews and ratings for food items and overall ordering experience.
 * Provides feedback for quality control and builds social proof.
 * 
 * WHY THIS STRUCTURE:
 * - foodId: Links review to specific food item
 * - userId: Links review to customer account
 * - orderId: Links review to specific order (for authenticity - only customers who ordered can review)
 * - rating: 1-5 star rating (indexed for sorting)
 * - helpful votes: Community-driven moderation
 * - status: Approval workflow for spam/abuse prevention
 * - images: Allow photo uploads with reviews
 * - Indexes: Enable sorting by rating, filtering by status, user review history
 */

const reviewSchema = new mongoose.Schema({
  // References
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: true,
    index: true // Index for food rating queries
  },
  
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    index: true // Index for user's reviews
  },
  
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    default: null
    // Validates that reviewer actually ordered this item
  },
  
  // Customer Information
  customerName: {
    type: String,
    default: 'Anonymous',
    trim: true
  },
  
  // Review Content
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    index: true // Index for sorting by rating (newest high-rated first)
  },
  
  title: {
    type: String,
    default: '',
    maxlength: 100
  },
  
  comment: {
    type: String,
    required: true,
    minlength: 10,
    maxlength: 1000
  },
  
  // Media
  images: [{
    type: String
    // Photo URLs of the dish
  }],
  
  // Community Features
  helpfulCount: {
    type: Number,
    default: 0,
    min: 0
    // How many users found this review helpful
  },
  
  unhelpfulCount: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // Moderation
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Flagged'],
    default: 'Pending',
    index: true // Index for admin moderation queue
  },
  
  rejectionReason: {
    type: String,
    default: ''
  },
  
  moderatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  moderatedAt: Date,
  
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
    index: true // Index for newest reviews
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// ── Indexes ──────────────────────────────────────────────
// Used for: Display food reviews (approved, newest/highest rated first)
reviewSchema.index({ foodId: 1, status: 1, rating: -1, createdAt: -1 })

// Used for: User's review history
reviewSchema.index({ userId: 1, createdAt: -1 })

// Used for: Admin moderation queue
reviewSchema.index({ status: 1, createdAt: 1 })

// Used for: Most helpful reviews for a food item
reviewSchema.index({ foodId: 1, status: 1, helpfulCount: -1 })

// Used for: Soft delete queries
reviewSchema.index({ isActive: 1, deletedAt: 1 })

export default mongoose.model('Review', reviewSchema)
