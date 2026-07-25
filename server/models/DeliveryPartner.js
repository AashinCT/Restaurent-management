import mongoose from 'mongoose'

/**
 * DeliveryPartner Model
 * 
 * PURPOSE: Track delivery personnel, their performance metrics, and availability.
 * Supports logistics optimization and driver management.
 * 
 * WHY THIS STRUCTURE:
 * - User reference: Can be extended from base User model
 * - Status: Track availability (available, busy, offline)
 * - Location: Real-time GPS for route optimization
 * - Performance: Ratings and metrics for quality control
 * - Documents: ID, license verification for compliance
 * - Vehicle: Track vehicle info and maintenance
 * - Schedule: Manage working hours and shifts
 * - Soft delete: Archive inactive drivers
 * - Indexes: Enable location-based and performance queries
 */

const deliveryPartnerSchema = new mongoose.Schema({
  // Basic Information
  firstName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  
  lastName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2
  },
  
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  
  phone: {
    type: String,
    required: true,
    match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit phone number'],
    index: true
  },
  
  // Account Status
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Suspended', 'OnLeave'],
    default: 'Active',
    index: true // Index for finding available drivers
  },
  
  onlineStatus: {
    type: String,
    enum: ['Online', 'Busy', 'OffDuty', 'Offline'],
    default: 'Offline',
    index: true // Index for real-time availability
  },
  
  lastStatusChange: Date,
  
  // Current Location (for logistics)
  currentLocation: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [0, 0]
    },
    address: String,
    updatedAt: Date
  },
  
  // Service Area
  serviceableAreas: [{
    areaName: String,
    pincode: String
  }],
  
  // Documents
  documents: {
    idProof: {
      type: String, // Document URL/ID
      verified: Boolean,
      verifiedAt: Date
    },
    drivingLicense: {
      type: String,
      licenseNumber: String,
      expiryDate: Date,
      verified: Boolean,
      verifiedAt: Date
    },
    backgroundCheck: {
      status: { type: String, enum: ['Pending', 'Cleared', 'Failed'], default: 'Pending' },
      completedAt: Date,
      validUntil: Date
    }
  },
  
  // Vehicle Information
  vehicle: {
    type: {
      type: String,
      enum: ['Bike', 'Scooter', 'Car', 'Bicycle', 'Walking'],
      default: 'Bike'
    },
    registrationNumber: String,
    insuranceExpiry: Date,
    pollutionCertificate: {
      expiryDate: Date
    }
  },
  
  // Performance Metrics
  rating: {
    type: Number,
    default: 5,
    min: 1,
    max: 5,
    index: true // Index for sorting by rating
  },
  
  totalDeliveries: {
    type: Number,
    default: 0,
    min: 0
  },
  
  successfulDeliveries: {
    type: Number,
    default: 0,
    min: 0
  },
  
  cancelledDeliveries: {
    type: Number,
    default: 0,
    min: 0
  },
  
  averageDeliveryTime: {
    type: Number,
    default: 0
    // In minutes
  },
  
  onTimeDeliveryPercentage: {
    type: Number,
    default: 100,
    min: 0,
    max: 100
  },
  
  // Feedback
  reviews: [{
    orderId: mongoose.Schema.Types.ObjectId,
    rating: Number,
    comment: String,
    createdAt: Date
  }],
  
  // Schedule & Shift
  workingDays: {
    monday: { start: String, end: String },
    tuesday: { start: String, end: String },
    wednesday: { start: String, end: String },
    thursday: { start: String, end: String },
    friday: { start: String, end: String },
    saturday: { start: String, end: String },
    sunday: { start: String, end: String }
  },
  
  currentShift: {
    startTime: Date,
    endTime: Date
  },
  
  // Earnings & Payments
  totalEarnings: {
    type: Number,
    default: 0,
    min: 0
  },
  
  bankAccount: {
    accountHolder: String,
    accountNumber: String,
    ifscCode: String,
    bankName: String,
    verified: Boolean
  },
  
  paymentStatus: {
    type: String,
    enum: ['Active', 'OnHold', 'Suspended'],
    default: 'Active'
  },
  
  // Emergency Contact
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  
  // Compliance
  termsAccepted: Boolean,
  termsAcceptedAt: Date,
  
  backgroundCheckValidUntil: Date,
  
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

// ── Geospatial Index for location-based queries ────────
// Used for: Find nearest available delivery partners
deliveryPartnerSchema.index({ 'currentLocation.coordinates': '2dsphere' })

// ── Indexes ──────────────────────────────────────────────
// Used for: Finding available drivers for delivery assignment
deliveryPartnerSchema.index({ onlineStatus: 1, status: 1, rating: -1 })

// Used for: Performance evaluation
deliveryPartnerSchema.index({ totalDeliveries: 1, rating: -1 })

// Used for: Finding drivers by service area
deliveryPartnerSchema.index({ 'serviceableAreas.pincode': 1, onlineStatus: 1 })

// Used for: Compliance verification
deliveryPartnerSchema.index({ 'documents.backgroundCheck.status': 1, backgroundCheckValidUntil: 1 })

// Used for: Payment processing
deliveryPartnerSchema.index({ paymentStatus: 1, totalEarnings: 1 })

// Used for: Soft delete queries
deliveryPartnerSchema.index({ isActive: 1, deletedAt: 1 })

export default mongoose.model('DeliveryPartner', deliveryPartnerSchema)
