import mongoose from 'mongoose'

/**
 * Inventory Model
 * 
 * PURPOSE: Stock management for food items, ingredients, and supplies.
 * Tracks availability, low-stock alerts, and supplier information.
 * 
 * WHY THIS STRUCTURE:
 * - foodId: Links inventory to specific food item
 * - currentStock: Real-time stock level
 * - minStockLevel: Alert threshold for reordering
 * - unit: Measurement unit (pieces, kg, liters, etc.)
 * - supplier: Reorder information
 * - costPrice: Procurement cost for P&L calculations
 * - lastRestockedAt: Monitor stock movement
 * - history: Track stock level changes over time
 * - Indexes: Enable stock queries and low-stock alerts
 */

const inventorySchema = new mongoose.Schema({
  // Product Reference
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: true,
    unique: true,
    index: true // Index for stock lookups
  },
  
  // Stock Levels
  currentStock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
    // Quantity available now
  },
  
  minStockLevel: {
    type: Number,
    default: 10,
    min: 0
    // Reorder when stock drops below this
  },
  
  maxStockLevel: {
    type: Number,
    default: 100,
    min: 0
    // Don't order more than this
  },
  
  // Unit & Measurement
  unit: {
    type: String,
    enum: ['Piece', 'kg', 'Liter', 'Box', 'Pack', 'Dozen', 'Gram', 'Ml'],
    default: 'Piece'
    // How stock is measured
  },
  
  // Supplier Information
  supplier: {
    name: String,
    phone: String,
    email: String,
    address: String,
    leadTime: Number // Days to receive order
  },
  
  // Pricing
  costPrice: {
    type: Number,
    default: 0,
    min: 0
    // What we pay supplier per unit
  },
  
  lastProcurementCost: {
    type: Number,
    default: 0
    // For cost variance analysis
  },
  
  // Stock Movement
  lastRestockedAt: Date,
  lastRestockedQty: Number,
  
  totalStockIn: {
    type: Number,
    default: 0
    // Cumulative units received
  },
  
  totalStockOut: {
    type: Number,
    default: 0
    // Cumulative units sold/used
  },
  
  // Status Flags
  isLowStock: {
    type: Boolean,
    default: false,
    index: true // Index for low-stock alerts
  },
  
  isOutOfStock: {
    type: Boolean,
    default: false,
    index: true // Index for out-of-stock queries
  },
  
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  
  // Reorder Information
  reorderQty: {
    type: Number,
    default: 50,
    min: 1
    // Standard reorder quantity
  },
  
  reorderStatus: {
    type: String,
    enum: ['Not Needed', 'Pending', 'Ordered', 'Received'],
    default: 'Not Needed'
  },
  
  pendingOrderQty: {
    type: Number,
    default: 0
  },
  
  expectedDeliveryDate: Date,
  
  // Stock History (for analytics)
  stockHistory: [{
    date: Date,
    quantity: Number,
    type: String, // 'in', 'out', 'adjustment'
    reason: String,
    changedBy: mongoose.Schema.Types.ObjectId
  }],
  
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
// Used for: Low stock alerts for admin
inventorySchema.index({ isLowStock: 1, minStockLevel: 1 })

// Used for: Out of stock items for menu
inventorySchema.index({ isOutOfStock: 1, isActive: 1 })

// Used for: Reorder status tracking
inventorySchema.index({ reorderStatus: 1, expectedDeliveryDate: 1 })

// Used for: Stock aging analysis
inventorySchema.index({ lastRestockedAt: 1 })

// Used for: Supplier performance
inventorySchema.index({ 'supplier.name': 1, lastRestockedAt: -1 })

export default mongoose.model('Inventory', inventorySchema)
