import mongoose from 'mongoose'

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: {
    type: String,
    enum: ['Starters', 'Main Course', 'Chinese', 'Indian', 'Biryani', 'Desserts', 'Beverages', 'Appetizers', 'Soups', 'Salads'],
    required: true
  },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviews: { type: Number, default: 0 },
  isVegetarian: { type: Boolean, default: false },
  calories: { type: Number, default: 0 },
  ingredients: { type: [String], default: [] },
  isAvailable: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  spicyLevel: { type: Number, default: 0, min: 0, max: 5 },
  preparationTime: { type: Number, default: 30 },
  tags: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

foodSchema.index({ name: 'text', description: 'text' })
foodSchema.index({ category: 1, isAvailable: 1, rating: -1 })

export default mongoose.model('Food', foodSchema)
