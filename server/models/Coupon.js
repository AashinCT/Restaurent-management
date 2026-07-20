import mongoose from 'mongoose'

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true,
  },
  type: {
    type: String,
    enum: ['percent', 'flat'],
    required: true,
  },
  discount: {
    type: Number,
    required: true,
    min: 0,
  },
  minOrder: { type: Number, default: 0 },
  maxDiscount: { type: Number, default: 0 }, // 0 = unlimited
  description: { type: String, default: '' },
  expiry: { type: Date, required: true },
  active: { type: Boolean, default: true },
  usedCount: { type: Number, default: 0 },
  usedBy: [{ type: String }],       // store emails to prevent reuse
  createdAt: { type: Date, default: Date.now },
})

couponSchema.index({ code: 1 })

export default mongoose.model('Coupon', couponSchema)
