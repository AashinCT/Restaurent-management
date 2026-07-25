import mongoose from 'mongoose'
import bcryptjs from 'bcryptjs'
import crypto from 'crypto'

const userSchema = new mongoose.Schema({
  // Basic Info
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false // Don't return password by default
  },
  phone: {
    type: String,
    required: true,
    match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit phone number']
  },
  
  // Role & Status
  role: {
    type: String,
    enum: {
      values: ['customer', 'admin', 'delivery'],
      message: 'Role must be customer, admin, or delivery'
    },
    default: 'customer',
    index: true // Index for role-based queries
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true // Index for active user queries
  },
  
  // Email Verification
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  emailVerificationToken: String,
  emailVerificationExpires: Date,
  
  // Password Reset
  passwordResetToken: String,
  passwordResetExpires: Date,
  passwordChangedAt: Date,
  
  // Account Security
  loginAttempts: {
    type: Number,
    default: 0,
    min: 0
  },
  lockUntil: Date,
  lastLogin: Date,
  
  // User Profile
  profileImage: {
    type: String,
    default: ''
  },
  favoriteItems: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food'
  }],
  addresses: [{
    label: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    isDefault: Boolean,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Loyalty & Order Info
  loyaltyPoints: {
    type: Number,
    default: 0,
    min: 0
  },
  totalOrders: {
    type: Number,
    default: 0,
    min: 0
  },
  totalSpent: {
    type: Number,
    default: 0,
    min: 0
  },
  
  // Preferences
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true }
    },
    dietary: {
      vegetarian: { type: Boolean, default: false },
      vegan: { type: Boolean, default: false },
      glutenFree: { type: Boolean, default: false },
      allergens: [String]
    }
  },
  
  // Soft Delete Support
  deletedAt: Date,
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // Index for sorting by creation date
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true })

// ── Indexes for optimized queries ──────────────────────────────
// Compound index for filtering users by role and active status
userSchema.index({ role: 1, isActive: 1 })

// Compound index for email verification queries
userSchema.index({ emailVerificationToken: 1, emailVerificationExpires: 1 })

// Compound index for password reset queries
userSchema.index({ passwordResetToken: 1, passwordResetExpires: 1 })

// Index for soft delete queries (find active users only)
userSchema.index({ deletedAt: 1 })

// TTL Index: Auto-delete unverified email tokens after 24 hours
// emailVerificationExpires is set to 24 hours in generateEmailVerificationToken()
userSchema.index(
  { emailVerificationExpires: 1 },
  { expireAfterSeconds: 0, sparse: true }
  // sparse: true = ignore null values (verified users have null expires)
)

// TTL Index: Auto-delete password reset tokens after 1 hour
// passwordResetExpires is set to 1 hour in generatePasswordResetToken()
userSchema.index(
  { passwordResetExpires: 1 },
  { expireAfterSeconds: 0, sparse: true }
  // sparse: true = ignore null values (users without reset tokens have null expires)
)

// Hash password before saving (only if modified)
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next()
  }

  try {
    const salt = await bcryptjs.genSalt(10)
    this.password = await bcryptjs.hash(this.password, salt)
    return next()
  } catch (error) {
    return next(error)
  }
})

/**
 * Instance Methods
 */

// Compare password with hashed password
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password)
}

// Generate email verification token
userSchema.methods.generateEmailVerificationToken = function() {
  const token = crypto.randomBytes(32).toString('hex')
  this.emailVerificationToken = crypto.createHash('sha256').update(token).digest('hex')
  this.emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours
  return token
}

// Generate password reset token
userSchema.methods.generatePasswordResetToken = function() {
  const token = crypto.randomBytes(32).toString('hex')
  this.passwordResetToken = crypto.createHash('sha256').update(token).digest('hex')
  this.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000) // 1 hour
  return token
}

// Check if account is locked
userSchema.methods.isLocked = function() {
  return this.lockUntil && this.lockUntil > Date.now()
}

// Increment failed login attempts
userSchema.methods.incLoginAttempts = async function() {
  // Reset attempts if lock has expired
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return this.updateOne({
      $set: { loginAttempts: 1 },
      $unset: { lockUntil: 1 }
    })
  }

  // Increment attempts
  const updates = { $inc: { loginAttempts: 1 } }

  // Lock account after 5 failed attempts for 30 minutes
  const maxAttempts = 5
  const lockTime = 30 * 60 * 1000 // 30 minutes

  if (this.loginAttempts + 1 >= maxAttempts && !this.isLocked()) {
    updates.$set = { lockUntil: new Date(Date.now() + lockTime) }
  }

  return this.updateOne(updates)
}

// Reset login attempts
userSchema.methods.resetLoginAttempts = async function() {
  return this.updateOne({
    $set: { loginAttempts: 0, lastLogin: new Date() },
    $unset: { lockUntil: 1 }
  })
}

// Verify email verification token
userSchema.statics.verifyEmailToken = async function(token) {
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
  return this.findOne({
    emailVerificationToken: hashedToken,
    emailVerificationExpires: { $gt: Date.now() }
  })
}

// Verify password reset token
userSchema.statics.verifyPasswordResetToken = async function(token) {
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex')
  return this.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() }
  })
}

export default mongoose.model('User', userSchema)
