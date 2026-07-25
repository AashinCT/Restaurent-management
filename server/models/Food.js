import mongoose from 'mongoose'

/**
 * Food Model
 * 
 * PURPOSE: Represents individual menu items with complete nutritional and 
 * operational information for order fulfillment and discovery.
 * 
 * WHY THIS STRUCTURE:
 * - categoryId: References Category collection for hierarchical management
 * - category: Fallback string for backward compatibility with existing data
 * - price: Stored with precision, min validation prevents negative values
 * - rating: Calculated from reviews, cached here for query performance
 * - isAvailable/isFeatured: Quick filtering flags for menu queries
 * - spicyLevel: Helps users filter by preference
 * - preparationTime: Used for estimated delivery calculations
 * - images: Array supports gallery functionality
 * - tags: Enable faceted search and filtering
 * - isActive/deletedAt: Soft delete allows archiving without data loss
 * - Indexes: Optimize text search, category/availability filters, and featured items
 */

const foodSchema = new mongoose.Schema({
  // Basic Information
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100,
    index: true // Index for name lookups
  },
  
  description: {
    type: String,
    default: '',
    maxlength: 1000
  },
  
  // Category Reference (primary)
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    index: true // Index for category-based queries
  },
  
  // Category Fallback (for backward compatibility)
  category: {
    type: String,
    enum: ['Starters', 'Main Course', 'Chinese', 'Indian', 'Biryani', 'Desserts', 'Beverages', 'Appetizers', 'Soups', 'Salads'],
    default: 'Main Course'
  },
  
  // Pricing
  price: {
    type: Number,
    required: true,
    min: 0
  },
  
  originalPrice: {
    type: Number,
    default: 0,
    min: 0
    // Used for showing discounts: "Was ₹500, now ₹400"
  },
  
  // Images
  image: {
    type: String,
    default: ''
  },
  
  images: [{
    type: String
    // Gallery support for product detail page
  }],
  
  // Ratings & Reviews
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
    index: true // Index for sorting by rating
  },
  
  reviews: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // Nutritional Information
  isVegetarian: {
    type: Boolean,
    default: false,
    index: true // Index for dietary filtering
  },
  
  isVegan: {
    type: Boolean,
    default: false
  },
  
  calories: {
    type: Number,
    default: 0,
    min: 0
  },
  
  ingredients: [{
    type: String
  }],
  
  // Allergen Information
  allergens: [{
    type: String
    // e.g., "peanuts", "dairy", "gluten"
  }],
  
  // Operational Fields
  isAvailable: {
    type: Boolean,
    default: true,
    index: true // Index for availability filtering in menu queries
  },
  
  isFeatured: {
    type: Boolean,
    default: false,
    index: true // Index for featured items queries
  },
  
  spicyLevel: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
    index: true // Index for spicy level filtering
  },
  
  preparationTime: {
    type: Number,
    default: 30,
    min: 1,
    max: 120
    // In minutes, used for delivery time estimation
  },
  
  // Categorization & Discovery
  tags: [{
    type: String
    // e.g., "bestseller", "healthy", "spicy", "new"
  }],
  
  // Soft Delete Support
  isActive: {
    type: Boolean,
    default: true,
    index: true // Index for querying active items only
  },
  
  deletedAt: Date,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // Index for sorting by newest items
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// ── Text Indexes for Full-Text Search ────────────────────
// Used for: db.foods.find({ $text: { $search: "butter chicken" } })
foodSchema.index({ name: 'text', description: 'text', ingredients: 'text', tags: 'text' })

// ── Compound Indexes for Common Query Patterns ──────────
// Used for: Find available foods in category, sorted by rating
foodSchema.index({ categoryId: 1, isAvailable: 1, rating: -1 })

// Used for: Get featured items available for menu
foodSchema.index({ isFeatured: 1, isAvailable: 1, rating: -1 })

// Used for: Filter by multiple criteria (category + veg + availability)
foodSchema.index({ isVegetarian: 1, isAvailable: 1, price: 1 })

// Used for: Soft delete queries (find active foods only)
foodSchema.index({ isActive: 1, deletedAt: 1 })

// Used for: Dietary filtering with availability
foodSchema.index({ isVegan: 1, isVegetarian: 1, isAvailable: 1 })

export default mongoose.model('Food', foodSchema)
