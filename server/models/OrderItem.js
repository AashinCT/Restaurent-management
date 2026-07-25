import mongoose from 'mongoose'

/**
 * OrderItem Model
 * 
 * PURPOSE: Represents individual line items within an order. Separates concerns
 * between order header (Order model) and order details (OrderItem model).
 * 
 * WHY THIS STRUCTURE:
 * - orderId: Reference to parent order for querying items by order
 * - foodId: Reference to Food collection for product details
 * - quantity: How many units of this item
 * - priceAtPurchase: Capture price at time of order (handles price changes later)
 * - notes: Customer special instructions for specific items (e.g., "no onions")
 * - status: Track individual item preparation status if needed
 * - Indexes: Enable quick lookup of items by order or food
 */

const orderItemSchema = new mongoose.Schema({
  // Reference to Order
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
    index: true // Index to quickly find all items in an order
  },
  
  // Reference to Food Product
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: true,
    index: true // Index for product popularity analysis
  },
  
  // Product Information (stored for historical record)
  foodName: {
    type: String,
    required: true
    // Captured at order time to show what customer ordered, even if product name changes
  },
  
  // Quantity & Pricing
  quantity: {
    type: Number,
    required: true,
    min: 1,
    max: 100
  },
  
  priceAtPurchase: {
    type: Number,
    required: true,
    min: 0
    // Captured price at time of order, not the current Food.price
    // Used for: (1) Accurate invoice generation, (2) Revenue reporting
  },
  
  subtotal: {
    type: Number,
    required: true,
    min: 0
    // quantity * priceAtPurchase (cached for query performance)
  },
  
  // Customization
  customizations: [{
    name: String,
    value: String,
    additionalPrice: {
      type: Number,
      default: 0
    }
    // e.g., { name: "Size", value: "Large", additionalPrice: 50 }
    // e.g., { name: "Extra cheese", value: "Yes", additionalPrice: 30 }
  }],
  
  specialInstructions: {
    type: String,
    default: ''
    // e.g., "No onions, extra sauce on the side"
  },
  
  // Status Tracking
  status: {
    type: String,
    enum: ['Pending', 'Preparing', 'Ready', 'Packed', 'Delivered', 'Cancelled'],
    default: 'Pending',
    index: true // Index for order preparation tracking
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// ── Compound Index for order detail queries ──────────────
// Used for: Find all items in a specific order
orderItemSchema.index({ orderId: 1, createdAt: -1 })

// Used for: Analytics - most popular items across all orders
orderItemSchema.index({ foodId: 1, quantity: 1 })

// Used for: Prepare kitchen queue - get items by preparation status
orderItemSchema.index({ orderId: 1, status: 1 })

export default mongoose.model('OrderItem', orderItemSchema)
