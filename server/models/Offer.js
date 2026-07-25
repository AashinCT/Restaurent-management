import mongoose from 'mongoose'

/**
 * Offer Model
 * 
 * PURPOSE: Manage promotional offers, deals, and special campaigns.
 * Separate from coupons for different discount strategies.
 * 
 * WHY THIS STRUCTURE:
 * - type: Different promotion strategies (percent, flat, BOGO, etc.)
 * - applicableItems: Target specific foods or categories
 * - startDate/endDate: Time-bounded promotions
 * - maxUsageCount: Control campaign budget
 * - isActive/deletedAt: Soft delete for archiving
 * - Indexes: Enable quick filtering and analytics
 */

const offerSchema = new mongoose.Schema({
  // Basic Information
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  
  description: {
    type: String,
    default: '',
    maxlength: 500
  },
  
  // Discount Type & Amount
  type: {
    type: String,
    enum: ['percent', 'flat', 'bogo', 'free-shipping', 'combo'],
    required: true
    // percent: Percentage discount (e.g., 20% off)
    // flat: Fixed amount discount (e.g., ₹100 off)
    // bogo: Buy one get one (e.g., buy burger, get fries free)
    // free-shipping: Free delivery
    // combo: Specific item combination deal
  },
  
  discountValue: {
    type: Number,
    required: true,
    min: 0
  },
  
  maxDiscount: {
    type: Number,
    default: 0,
    min: 0
    // For percent discounts: cap the discount (e.g., max ₹500 off even with 50% discount)
  },
  
  minOrderAmount: {
    type: Number,
    default: 0,
    min: 0
    // Minimum order value required
  },
  
  // Applicability
  applicableItems: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food'
    // If empty, applies to entire restaurant
  }],
  
  applicableCategories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
    // Category-level discounts
  }],
  
  // Scheduling
  startDate: {
    type: Date,
    required: true
  },
  
  endDate: {
    type: Date,
    required: true
  },
  
  // Usage Controls
  maxUsageCount: {
    type: Number,
    default: null
    // null = unlimited usage
  },
  
  currentUsageCount: {
    type: Number,
    default: 0
    // Incremented each time offer is used
  },
  
  maxUsagePerUser: {
    type: Number,
    default: 1
    // How many times each user can use this offer
  },
  
  // Visibility & Status
  isActive: {
    type: Boolean,
    default: true,
    index: true // Index for finding active offers
  },
  
  isPinned: {
    type: Boolean,
    default: false
    // Show at top of offers list
  },
  
  displayPriority: {
    type: Number,
    default: 0
    // Higher number = shown first
  },
  
  // Image/Marketing
  bannerImage: {
    type: String,
    default: ''
  },
  
  // Code (optional - some offers don't need codes)
  code: {
    type: String,
    default: '',
    unique: true,
    sparse: true // Allow multiple null values
  },
  
  // Soft Delete Support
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
// Used for: Get active offers for display
offerSchema.index({ isActive: 1, isPinned: -1, displayPriority: -1, startDate: 1 })

// Used for: Check offer validity (current time between start and end)
offerSchema.index({ startDate: 1, endDate: 1, isActive: 1 })

// Used for: Soft delete queries
offerSchema.index({ deletedAt: 1 })

// Used for: Offer code lookup
offerSchema.index({ code: 1, isActive: 1 })

// Used for: Analytics - usage tracking
offerSchema.index({ currentUsageCount: 1, createdAt: -1 })

export default mongoose.model('Offer', offerSchema)
