import mongoose from 'mongoose'

/**
 * Category Model
 * 
 * PURPOSE: Separate collection for food categories to allow dynamic management
 * instead of hardcoded enums. Enables hierarchy, descriptions, and image handling.
 * 
 * WHY THIS STRUCTURE:
 * - name: Category identifier (e.g., "Chinese", "Biryani")
 * - slug: URL-friendly identifier for API queries
 * - description: Marketing description for UI display
 * - image: Category thumbnail image URL
 * - icon: Icon name/URL for UI rendering
 * - isActive: Ability to hide categories without deleting them
 * - displayOrder: Control category ordering in menus
 * - deletedAt: Soft delete support for historical records
 * - Indexes: Optimize searches by slug, active status queries
 */

const categorySchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50,
    unique: true,
    index: true // Index for name lookups
  },
  
  // URL-friendly identifier
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true // Index for slug-based queries (API filtering)
  },
  
  // Display Information
  description: {
    type: String,
    default: '',
    maxlength: 500
  },
  
  image: {
    type: String,
    default: ''
  },
  
  icon: {
    type: String,
    default: ''
  },
  
  // Status & Management
  isActive: {
    type: Boolean,
    default: true,
    index: true // Index to quickly filter active categories
  },
  
  displayOrder: {
    type: Number,
    default: 0
    // Used for sorting categories in UI: Category.find().sort({ displayOrder: 1 })
  },
  
  // Food count for analytics (denormalized for query performance)
  foodCount: {
    type: Number,
    default: 0,
    min: 0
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

// ── Compound Index for efficient queries ─────────────────
// Used for queries like: Find all active categories, sorted by display order
categorySchema.index({ isActive: 1, displayOrder: 1 })

// Used for querying: Get category by slug if active
categorySchema.index({ slug: 1, isActive: 1 })

// Pre-save hook: automatically generate slug from name
categorySchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
  }
  next()
})

export default mongoose.model('Category', categorySchema)
