import mongoose from 'mongoose'

/**
 * Gallery Model
 * 
 * PURPOSE: Comprehensive image management for all entities (food items, restaurant,
 * events, promotions). Centralized media storage and optimization.
 * 
 * WHY THIS STRUCTURE:
 * - entityType: Support images for Food, Restaurant, Offer, Event, etc.
 * - entityId: Reference to the specific entity
 * - multiple image URLs: Original, thumbnail, multiple resolutions
 * - altText: SEO and accessibility
 * - isPrimary: Which image shows in lists
 * - isFeatured: Highlight images for banners
 * - uploadedBy: Track who uploaded (admin audit trail)
 * - deletedAt: Soft delete for archiving
 */

const gallerySchema = new mongoose.Schema({
  // Entity Reference
  entityType: {
    type: String,
    enum: ['Food', 'Restaurant', 'Offer', 'Reservation', 'Review', 'Event'],
    required: true
  },
  
  entityId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    index: true // Index for entity image queries
  },
  
  // Image Information
  title: {
    type: String,
    default: '',
    maxlength: 100
  },
  
  description: {
    type: String,
    default: '',
    maxlength: 500
  },
  
  // Image URLs (different resolutions)
  originalUrl: {
    type: String,
    required: true
    // Full resolution image
  },
  
  thumbnailUrl: {
    type: String,
    default: ''
    // 200x200px for lists
  },
  
  mediumUrl: {
    type: String,
    default: ''
    // 400x400px for detail pages
  },
  
  largeUrl: {
    type: String,
    default: ''
    // 800x800px for gallery view
  },
  
  // Image Metadata
  mimeType: {
    type: String,
    default: 'image/jpeg'
  },
  
  fileSize: {
    type: Number,
    default: 0
    // In bytes
  },
  
  width: Number,
  height: Number,
  
  // SEO & Accessibility
  altText: {
    type: String,
    default: '',
    maxlength: 200
    // For screen readers and SEO
  },
  
  // Display Properties
  displayOrder: {
    type: Number,
    default: 0
    // Control image ordering in galleries
  },
  
  isPrimary: {
    type: Boolean,
    default: false
    // Show this image in product lists
  },
  
  isFeatured: {
    type: Boolean,
    default: false
    // Highlight for banners or prominent display
  },
  
  // Status & Tags
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  
  tags: [{
    type: String
    // e.g., "food", "garnish", "plating", "closeup"
  }],
  
  // Upload Information
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
    // Which admin/staff member uploaded
  },
  
  uploadedAt: {
    type: Date,
    default: Date.now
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
// Used for: Get all images for an entity
gallerySchema.index({ entityType: 1, entityId: 1, displayOrder: 1 })

// Used for: Get primary image for product list
gallerySchema.index({ entityType: 1, entityId: 1, isPrimary: 1 })

// Used for: Featured image queries for banners
gallerySchema.index({ entityType: 1, isFeatured: 1, isActive: 1 })

// Used for: Soft delete queries
gallerySchema.index({ isActive: 1, deletedAt: 1 })

// Used for: Upload audit trail
gallerySchema.index({ uploadedBy: 1, uploadedAt: -1 })

export default mongoose.model('Gallery', gallerySchema)
