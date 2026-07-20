/**
/**
 * RestaurantHub – Database Seed Script
 * Run: npm run seed
 *
 * Creates:
 *  • 1 admin user    (admin@restauranthub.com / admin123)
 *  • 1 demo customer (customer@restauranthub.com / customer123)
 *  • 30 food items across all categories
 *  • 3 sample coupons
 *  • 3 sample reservations
 *  • 5 approved reviews
 */

import mongoose from 'mongoose'
import dotenv from 'dotenv'
import bcryptjs from 'bcryptjs'

dotenv.config()

const MONGO_URI = process.env.MONGODB_URI || process.env.DB_URI || 'mongodb://localhost:27017/restauranthub'

// ── Mini inline schemas (avoids import issues when run standalone) ──────────
const userSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true }, password: String,
  phone: String, role: { type: String, default: 'customer' },
  isActive: { type: Boolean, default: true },
  loyaltyPoints: { type: Number, default: 0 },
  totalOrders: { type: Number, default: 0 },
  totalSpent: { type: Number, default: 0 },
  favoriteItems: [{ type: mongoose.Schema.Types.ObjectId }],
  addresses: [mongoose.Schema.Types.Mixed],
  createdAt: { type: Date, default: Date.now },
})
const foodSchema = new mongoose.Schema({
  name: String, description: String, category: String,
  price: Number, image: String, rating: Number, reviews: Number,
  isVegetarian: Boolean, calories: Number, ingredients: [String],
  isAvailable: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  spicyLevel: Number, preparationTime: Number,
  tags: [String],
  createdAt: { type: Date, default: Date.now },
})
const reservationSchema = new mongoose.Schema({
  name: String, email: String, phone: String,
  date: String, time: String, guests: Number,
  occasion: String, seating: String, instructions: String,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
})
const reviewSchema = new mongoose.Schema({
  food: { type: mongoose.Schema.Types.ObjectId, default: null },
  customerName: String, rating: Number, comment: String,
  status: { type: String, default: 'approved' },
  createdAt: { type: Date, default: Date.now },
})

const User = mongoose.models.User || mongoose.model('User', userSchema)
const Food = mongoose.models.Food || mongoose.model('Food', foodSchema)
const Reservation = mongoose.models.Reservation || mongoose.model('Reservation', reservationSchema)
const Review = mongoose.models.Review || mongoose.model('Review', reviewSchema)

const couponSchema = new mongoose.Schema({
  code: { type: String, unique: true, uppercase: true, trim: true },
  type: { type: String, enum: ['percent', 'flat'] },
  discount: Number,
  minOrder: { type: Number, default: 0 },
  maxDiscount: { type: Number, default: 0 },
  description: String,
  expiry: Date,
  active: { type: Boolean, default: true },
  usedCount: { type: Number, default: 0 },
  usedBy: [String],
  createdAt: { type: Date, default: Date.now },
})
const Coupon = mongoose.models.Coupon || mongoose.model('Coupon', couponSchema)

// ── Food catalogue ────────────────────────────────────────────────────────────
const FOODS = [
  // Starters
  { name: 'Paneer Tikka', description: 'Smoky grilled cottage cheese marinated in spiced yogurt, served with mint chutney.', category: 'Starters', price: 280, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80', rating: 4.7, reviews: 128, isVegetarian: true, calories: 320, ingredients: ['paneer', 'yogurt', 'red chilli', 'cumin', 'bell peppers', 'onion'], spicyLevel: 2, preparationTime: 25, isFeatured: true, tags: ['popular', 'grilled'] },
  { name: 'Veg Spring Rolls', description: 'Crispy golden rolls filled with seasoned mixed vegetables and glass noodles.', category: 'Starters', price: 180, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80', rating: 4.4, reviews: 89, isVegetarian: true, calories: 240, ingredients: ['cabbage', 'carrot', 'glass noodles', 'soy sauce', 'spring onion'], spicyLevel: 1, preparationTime: 20 },
  { name: 'Chicken 65', description: 'Deep-fried chicken tossed in a spicy tangy sauce with curry leaves.', category: 'Starters', price: 320, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80', rating: 4.8, reviews: 203, isVegetarian: false, calories: 420, ingredients: ['chicken', 'red chilli', 'curry leaves', 'ginger', 'garlic', 'cornflour'], spicyLevel: 4, preparationTime: 25, isFeatured: true, tags: ['spicy', 'popular'] },
  { name: 'Hara Bhara Kebab', description: 'Nutritious green kebabs made from spinach, peas and potato with aromatic spices.', category: 'Starters', price: 220, image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600&q=80', rating: 4.3, reviews: 67, isVegetarian: true, calories: 190, ingredients: ['spinach', 'peas', 'potato', 'green chilli', 'coriander', 'chaat masala'], spicyLevel: 1, preparationTime: 30 },

  // Main Course
  { name: 'Butter Chicken', description: 'Tender chicken in a rich, creamy tomato-based sauce with aromatic spices. A timeless classic.', category: 'Main Course', price: 380, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80', rating: 4.9, reviews: 342, isVegetarian: false, calories: 520, ingredients: ['chicken', 'tomato', 'cream', 'butter', 'kashmiri chilli', 'garam masala', 'fenugreek'], spicyLevel: 2, preparationTime: 35, isFeatured: true, tags: ['bestseller', 'creamy'] },
  { name: 'Dal Makhani', description: 'Slow-cooked black lentils simmered overnight with cream and aromatic spices. A restaurant signature.', category: 'Main Course', price: 290, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', rating: 4.8, reviews: 276, isVegetarian: true, calories: 390, ingredients: ['black dal', 'kidney beans', 'cream', 'butter', 'tomato', 'ginger'], spicyLevel: 1, preparationTime: 45, isFeatured: true, tags: ['slow-cooked', 'popular'] },
  { name: 'Palak Paneer', description: 'Cottage cheese cubes in a velvety smooth spinach gravy with mild spices.', category: 'Main Course', price: 310, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', rating: 4.6, reviews: 189, isVegetarian: true, calories: 350, ingredients: ['paneer', 'spinach', 'onion', 'tomato', 'cream', 'cumin'], spicyLevel: 1, preparationTime: 30 },
  { name: 'Lamb Rogan Josh', description: 'Slow-braised lamb in a Kashmiri-style sauce bursting with whole spices.', category: 'Main Course', price: 480, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', rating: 4.7, reviews: 134, isVegetarian: false, calories: 580, ingredients: ['lamb', 'yogurt', 'Kashmiri chilli', 'bay leaf', 'cardamom', 'clove'], spicyLevel: 3, preparationTime: 50, isFeatured: true },
  { name: 'Chole Bhature', description: 'Fluffy deep-fried bread served with spiced chickpea curry – a North Indian classic.', category: 'Main Course', price: 250, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80', rating: 4.5, reviews: 156, isVegetarian: true, calories: 650, ingredients: ['chickpeas', 'flour', 'onion', 'tomato', 'pomegranate powder', 'spices'], spicyLevel: 2, preparationTime: 35 },

  // Biryani
  { name: 'Hyderabadi Dum Biryani', description: 'Aromatic long-grain basmati rice slow-cooked with tender mutton in the authentic Dum style.', category: 'Biryani', price: 420, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.9, reviews: 415, isVegetarian: false, calories: 720, ingredients: ['basmati rice', 'mutton', 'saffron', 'caramelised onions', 'mint', 'ghee', 'biryani masala'], spicyLevel: 3, preparationTime: 60, isFeatured: true, tags: ['bestseller', 'dum-cooked'] },
  { name: 'Veg Biryani', description: 'Fragrant basmati rice loaded with garden vegetables and whole spices – comfort in every bite.', category: 'Biryani', price: 280, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80', rating: 4.5, reviews: 198, isVegetarian: true, calories: 560, ingredients: ['basmati rice', 'mixed vegetables', 'saffron', 'biryani masala', 'caramelised onions', 'mint'], spicyLevel: 2, preparationTime: 45 },
  { name: 'Chicken Biryani', description: 'Juicy chicken pieces layered with aromatic saffron rice – a crowd favourite.', category: 'Biryani', price: 360, image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80', rating: 4.8, reviews: 367, isVegetarian: false, calories: 680, ingredients: ['chicken', 'basmati rice', 'saffron', 'biryani masala', 'fried onions', 'ghee'], spicyLevel: 2, preparationTime: 50, isFeatured: true, tags: ['popular'] },
  { name: 'Prawn Biryani', description: 'Succulent prawns cooked with basmati rice and coastal spices. Coastal bliss in a pot.', category: 'Biryani', price: 480, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', rating: 4.6, reviews: 112, isVegetarian: false, calories: 620, ingredients: ['prawns', 'basmati rice', 'coconut', 'curry leaves', 'saffron', 'coastal spices'], spicyLevel: 3, preparationTime: 55 },

  // Chinese
  { name: 'Veg Manchurian', description: 'Crispy vegetable dumplings tossed in a sweet, tangy and spicy Indo-Chinese sauce.', category: 'Chinese', price: 220, image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80', rating: 4.4, reviews: 145, isVegetarian: true, calories: 310, ingredients: ['cabbage', 'carrot', 'cornflour', 'soy sauce', 'spring onion', 'chilli sauce'], spicyLevel: 3, preparationTime: 25, tags: ['indo-chinese'] },
  { name: 'Chicken Fried Rice', description: 'Wok-tossed basmati rice with chicken, vegetables and signature Indo-Chinese seasonings.', category: 'Chinese', price: 280, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80', rating: 4.5, reviews: 178, isVegetarian: false, calories: 490, ingredients: ['rice', 'chicken', 'egg', 'soy sauce', 'spring onion', 'chilli oil'], spicyLevel: 2, preparationTime: 20 },
  { name: 'Schezwan Noodles', description: 'Spicy wok-tossed noodles with a fiery Schezwan sauce and colourful vegetables.', category: 'Chinese', price: 240, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80', rating: 4.3, reviews: 123, isVegetarian: true, calories: 430, ingredients: ['noodles', 'schezwan sauce', 'bell peppers', 'spring onion', 'cabbage', 'soy sauce'], spicyLevel: 4, preparationTime: 20, tags: ['spicy'] },

  // Indian
  { name: 'Aloo Paratha', description: 'Crispy whole-wheat flatbread stuffed with spiced mashed potatoes, served with butter and yogurt.', category: 'Indian', price: 160, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80', rating: 4.6, reviews: 211, isVegetarian: true, calories: 380, ingredients: ['wheat flour', 'potato', 'green chilli', 'coriander', 'butter', 'yogurt'], spicyLevel: 1, preparationTime: 20 },
  { name: 'Masala Dosa', description: 'Crispy South Indian crepe filled with spiced potato filling, served with sambar and chutneys.', category: 'Indian', price: 180, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', rating: 4.7, reviews: 287, isVegetarian: true, calories: 340, ingredients: ['rice batter', 'potato', 'mustard seeds', 'curry leaves', 'turmeric', 'sambar'], spicyLevel: 1, preparationTime: 25, isFeatured: true },
  { name: 'Pav Bhaji', description: 'Spiced mixed vegetable mash served with buttery toasted buns – a Mumbai street food icon.', category: 'Indian', price: 190, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80', rating: 4.5, reviews: 176, isVegetarian: true, calories: 420, ingredients: ['mixed vegetables', 'pav bhaji masala', 'butter', 'pav bread', 'onion', 'lemon'], spicyLevel: 2, preparationTime: 25 },

  // Desserts
  { name: 'Gulab Jamun', description: 'Soft milk-solid dumplings soaked in fragrant rose-flavoured sugar syrup. Served warm.', category: 'Desserts', price: 120, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80', rating: 4.8, reviews: 312, isVegetarian: true, calories: 380, ingredients: ['milk solids', 'flour', 'rose water', 'cardamom', 'sugar syrup'], spicyLevel: 0, preparationTime: 15, isFeatured: true },
  { name: 'Mango Kulfi', description: 'Creamy traditional Indian ice cream with fresh Alphonso mango and pistachios.', category: 'Desserts', price: 140, image: 'https://images.unsplash.com/photo-1505394033641-40451e7e5e72?w=600&q=80', rating: 4.7, reviews: 198, isVegetarian: true, calories: 290, ingredients: ['milk', 'mango pulp', 'sugar', 'cardamom', 'pistachios', 'saffron'], spicyLevel: 0, preparationTime: 10 },
  { name: 'Chocolate Brownie', description: 'Warm fudgy dark chocolate brownie served with a scoop of vanilla ice cream.', category: 'Desserts', price: 180, image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=600&q=80', rating: 4.6, reviews: 143, isVegetarian: true, calories: 480, ingredients: ['dark chocolate', 'flour', 'eggs', 'butter', 'vanilla', 'walnuts'], spicyLevel: 0, preparationTime: 20 },
  { name: 'Rasgulla', description: 'Soft and spongy cottage-cheese balls simmered in light sugar syrup – a Bengali classic.', category: 'Desserts', price: 110, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80', rating: 4.5, reviews: 167, isVegetarian: true, calories: 210, ingredients: ['chhena', 'semolina', 'sugar', 'rose water', 'cardamom'], spicyLevel: 0, preparationTime: 10 },

  // Beverages
  { name: 'Masala Chai', description: 'Aromatic spiced tea brewed with ginger, cardamom, cinnamon and cloves. The quintessential brew.', category: 'Beverages', price: 60, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80', rating: 4.8, reviews: 534, isVegetarian: true, calories: 90, ingredients: ['black tea', 'milk', 'ginger', 'cardamom', 'cinnamon', 'cloves', 'sugar'], spicyLevel: 0, preparationTime: 5, isFeatured: true },
  { name: 'Mango Lassi', description: 'Chilled blended drink made with fresh yogurt and sweet Alphonso mangoes. Thick and refreshing.', category: 'Beverages', price: 120, image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&q=80', rating: 4.7, reviews: 289, isVegetarian: true, calories: 220, ingredients: ['yogurt', 'mango', 'sugar', 'cardamom', 'ice'], spicyLevel: 0, preparationTime: 5, isFeatured: true },
  { name: 'Fresh Lime Soda', description: 'Zingy fresh lime juice with soda water – sweet or salted, your choice.', category: 'Beverages', price: 80, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80', rating: 4.4, reviews: 178, isVegetarian: true, calories: 60, ingredients: ['lime juice', 'soda water', 'sugar', 'salt', 'mint'], spicyLevel: 0, preparationTime: 3 },
  { name: 'Cold Coffee', description: 'Rich blended iced coffee with milk and a hint of vanilla. A perfect afternoon pick-me-up.', category: 'Beverages', price: 150, image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80', rating: 4.5, reviews: 223, isVegetarian: true, calories: 180, ingredients: ['espresso', 'milk', 'ice cream', 'vanilla', 'sugar', 'ice'], spicyLevel: 0, preparationTime: 5 },
]

const REVIEWS = [
  { customerName: 'Priya Sharma', rating: 5, comment: 'Absolutely divine food! The Butter Chicken melts in your mouth. Best dining experience in the city by far. Will definitely come back!', status: 'approved' },
  { customerName: 'Rahul Mehta', rating: 5, comment: 'Exceptional service and stunning ambiance. The Hyderabadi Biryani is unmatched anywhere in Mumbai. We come here every weekend!', status: 'approved' },
  { customerName: 'Ananya Patel', rating: 4, comment: 'Great food and very attentive staff. The Dal Makhani is incredible – slow-cooked to perfection. Loved the cozy atmosphere.', status: 'approved' },
  { customerName: 'Vijay Kumar', rating: 5, comment: 'The Chicken 65 starter was out of this world spicy! Everything from the starters to desserts was top notch. Highly recommend!', status: 'approved' },
  { customerName: 'Sneha Joshi', rating: 4, comment: 'Wonderful restaurant with a great variety of dishes. The Masala Chai here is the best I\'ve ever had. Very clean and comfortable.', status: 'approved' },
]

const RESERVATIONS = [
  { name: 'Vikram Nair', email: 'vikram@example.com', phone: '9876500001', date: '2025-08-20', time: '7:00 PM', guests: 4, occasion: 'Anniversary', seating: 'Private Room', status: 'Approved' },
  { name: 'Deepika Sharma', email: 'deepika@example.com', phone: '9876500002', date: '2025-08-21', time: '8:00 PM', guests: 2, occasion: 'Birthday', seating: 'Indoor', status: 'Pending' },
  { name: 'Arjun Reddy', email: 'arjun@example.com', phone: '9876500003', date: '2025-08-22', time: '7:30 PM', guests: 6, occasion: 'Family Gathering', seating: 'Outdoor', status: 'Pending' },
]

// ── Main seed function ────────────────────────────────────────────────────────
async function seed() {
  try {
    console.log('🌱 Connecting to MongoDB...')
    await mongoose.connect(MONGO_URI)
    console.log('✅ Connected')

    // ── Users ────────────────────────────────
    const adminExists = await User.findOne({ email: 'admin@restauranthub.com' })
    if (!adminExists) {
      const adminHash = await bcryptjs.hash('admin123', 10)
      await User.create({
        name: 'Admin User', email: 'admin@restauranthub.com',
        password: adminHash, phone: '9000000001', role: 'admin',
      })
      console.log('👤 Admin user created  →  admin@restauranthub.com / admin123')
    } else {
      console.log('👤 Admin user already exists – skipped')
    }

    const custExists = await User.findOne({ email: 'customer@restauranthub.com' })
    if (!custExists) {
      const custHash = await bcryptjs.hash('customer123', 10)
      await User.create({
        name: 'Demo Customer', email: 'customer@restauranthub.com',
        password: custHash, phone: '9000000002', role: 'customer',
        loyaltyPoints: 850, totalOrders: 7, totalSpent: 3240,
      })
      console.log('👤 Customer user created  →  customer@restauranthub.com / customer123')
    } else {
      console.log('👤 Customer user already exists – skipped')
    }

    // ── Foods ────────────────────────────────
    const existingFoodCount = await Food.countDocuments()
    if (existingFoodCount === 0) {
      await Food.insertMany(FOODS)
      console.log(`🍽️  ${FOODS.length} food items inserted`)
    } else {
      console.log(`🍽️  Foods already exist (${existingFoodCount}) – skipped`)
    }

    // ── Reviews ──────────────────────────────
    const existingReviewCount = await Review.countDocuments()
    if (existingReviewCount === 0) {
      await Review.insertMany(REVIEWS)
      console.log(`⭐ ${REVIEWS.length} reviews inserted`)
    } else {
      console.log(`⭐ Reviews already exist – skipped`)
    }

    // ── Reservations ─────────────────────────
    const existingResCount = await Reservation.countDocuments()
    if (existingResCount === 0) {
      await Reservation.insertMany(RESERVATIONS)
      console.log(`📅 ${RESERVATIONS.length} reservations inserted`)
    } else {
      console.log(`📅 Reservations already exist – skipped`)
    }

    // ── Coupons ───────────────────────────────
    const COUPONS = [
      { code: 'WELCOME20', type: 'percent', discount: 20, minOrder: 200, maxDiscount: 100, description: '20% off for new customers',       expiry: new Date('2026-12-31'), active: true },
      { code: 'FLAT100',   type: 'flat',    discount: 100, minOrder: 500, maxDiscount: 100, description: '₹100 flat off on orders ₹500+',  expiry: new Date('2026-12-31'), active: true },
      { code: 'SAVE50',    type: 'flat',    discount: 50,  minOrder: 0,   maxDiscount: 50,  description: '₹50 off on any order',            expiry: new Date('2026-12-31'), active: true },
      { code: 'BOGO50',    type: 'percent', discount: 50,  minOrder: 600, maxDiscount: 200, description: '50% off on orders above ₹600',   expiry: new Date('2025-12-31'), active: true },
    ]
    for (const c of COUPONS) {
      const exists = await Coupon.findOne({ code: c.code })
      if (!exists) await Coupon.create(c)
    }
    console.log(`🏷️  ${COUPONS.length} coupons seeded`)

    console.log('\n🎉  Seed complete!')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('  Admin    →  admin@restauranthub.com   /  admin123')
    console.log('  Customer →  customer@restauranthub.com / customer123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('  Coupons: WELCOME20 | FLAT100 | SAVE50 | BOGO50')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  } catch (err) {
    console.error('❌ Seed error:', err.message)
    process.exit(1)
  } finally {
    await mongoose.disconnect()
    process.exit(0)
  }
}

seed()
