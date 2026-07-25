import mongoose from 'mongoose'

/**
 * Coupon Model
 * 
 * PURPOSE: One-time or limited-use discount codes for marketing and retention campaigns.
 * Different from Offers which are system-wide promotions.
 * 
 * WHY THIS STRUCTURE:
 * - code: Unique coupon code (e.g., "SAVE50")
 * - type: Discount type (percent vs flat amount)
 * - expiryDate: Time-based validity
 * - usedBy: Track which users already used (prevent abuse)
 * - maxUses: Campaign budget control
 * - applicable to: Target specific categories/items
 * - Indexes: Enable quick code lookup and usage tracking
 */

const couponSchema = new mongoose.Schema({
  // Coupon Code
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
    index: true, // Index for code lookup
    minlength: 3,
    maxlength: 20
  },
  
  // Discount Configuration
  type: {
    type: String,
    enum: ['percent', 'flat'],
    required: true
    // percent: Discount as percentage (e.g., 20%)
    // flat: Fixed amount discount (e.g., ₹100)
  },
  
  discount: {
    type: Number,
    required: true,
    min: 0
    // For percent: 1-100 (percent value)
    // For flat: amount in rupees
  },
  
  // Usage Constraints
  minOrderAmount: {
    type: Number,
    default: 0,
    min: 0
    // Minimum order value to use this coupon
  },
  
  maxDiscount: {
    type: Number,
    default: 0,
    min: 0
    // Maximum discount allowed (0 = unlimited, for percent discounts)
  },
  
  maxDiscountPercentage: {
    type: Number,
    default: 100,
    min: 0,
    max: 100
    // For flat discounts, limits max discount as % of order value
  },
  
  // Applicability
  applicableToCategories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
    // If empty, applies to all categories
  }],
  
  applicableToItems: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food'
    // If empty, applies to all items
  }],
  
  // Description & Marketing
  description: {
    type: String,
    default: '',
    maxlength: 200
  },
  
  // Validity
  startDate: {
    type: Date,
    default: Date.now
  },
  
  expiryDate: {
    type: Date,
    required: true,
    index: true // Index for finding valid coupons
  },
  
  // Usage Tracking
  isActive: {
    type: Boolean,
    default: true,
    index: true // Index for finding active coupons
  },
  
  usedCount: {
    type: Number,
    default: 0,
    min: 0
  },
  
  maxUses: {
    type: Number,
    default: 0,
    min: 0
    // 0 = unlimited uses
  },
  
  maxUsesPerUser: {
    type: Number,
    default: 1,
    min: 1
    // How many times each user can use this coupon
  },
  
  // Usage Tracking
  usedBy: [{
    userId: mongoose.Schema.Types.ObjectId,
    userEmail: String,
    usedAt: Date,
    usedCount: { type: Number, default: 1 }
    // Track which users used it and how many times
  }],
  
  // Admin Notes
  notes: {
    type: String,
    default: '',
    maxlength: 500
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
// Used for: Code validation during checkout
couponSchema.index({ code: 1, isActive: 1, expiryDate: 1 })

// Used for: Get active valid coupons for listing
couponSchema.index({ isActive: 1, expiryDate: 1, startDate: 1 })

// Used for: Check if user already used coupon (single query)
couponSchema.index({ code: 1, 'usedBy.userEmail': 1 })

// Used for: Budget exhaustion check
couponSchema.index({ code: 1, usedCount: 1, maxUses: 1 })

// Used for: Soft delete queries
couponSchema.index({ deletedAt: 1 })

export default mongoose.model('Coupon', couponSchema)
