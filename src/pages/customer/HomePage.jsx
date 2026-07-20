import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, Clock, Flame, ChevronRight, Phone, MapPin, Mail } from 'lucide-react'
import { foodsAPI } from '../../utils/api'
import { useCart } from '../../context/CartContext'

const HERO_DISHES = [
  { name: 'Butter Chicken', desc: 'Rich, creamy tomato-based curry', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80', price: 320 },
  { name: 'Paneer Tikka', desc: 'Smoky grilled cottage cheese', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80', price: 280 },
  { name: 'Biryani Royal', desc: 'Fragrant slow-cooked rice & spices', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', price: 380 },
]

const CATEGORIES = [
  { name: 'Starters', icon: '🥗', color: 'from-green-500 to-emerald-600' },
  { name: 'Main Course', icon: '🍛', color: 'from-orange-500 to-amber-600' },
  { name: 'Biryani', icon: '🍚', color: 'from-yellow-500 to-orange-500' },
  { name: 'Desserts', icon: '🍮', color: 'from-pink-500 to-rose-600' },
  { name: 'Beverages', icon: '🥤', color: 'from-blue-500 to-cyan-600' },
  { name: 'Chinese', icon: '🥢', color: 'from-red-500 to-orange-600' },
]

const TESTIMONIALS = [
  { name: 'Priya Sharma', rating: 5, text: 'Absolutely divine food! The butter chicken melts in your mouth. Best dining experience in the city.', avatar: 'P', role: 'Food Blogger' },
  { name: 'Rahul Mehta', rating: 5, text: 'Exceptional service and stunning ambiance. The biryani is unmatched. We come here every weekend!', avatar: 'R', role: 'Regular Customer' },
  { name: 'Ananya Patel', rating: 5, text: 'The perfect place for special occasions. Every dish is a masterpiece. Highly recommended!', avatar: 'A', role: 'Food Enthusiast' },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={14} className={s <= rating ? 'text-secondary fill-secondary' : 'text-gray-300'} />
      ))}
    </div>
  )
}

function FoodCard({ food }) {
  const { addToCart } = useCart()
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all border border-gray-100 dark:border-gray-700"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={food.image || `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80`}
          alt={food.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {food.isVegetarian
            ? <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full border border-green-300">VEG</span>
            : <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full border border-red-300">NON-VEG</span>
          }
        </div>
        {food.isFeatured && (
          <div className="absolute top-3 right-3 bg-secondary text-black text-xs font-bold px-2 py-0.5 rounded-full">
            ⭐ Featured
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">{food.name}</h3>
          <span className="text-primary dark:text-secondary font-bold text-sm shrink-0">₹{food.price}</span>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mb-3">{food.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1"><Star size={12} className="text-secondary fill-secondary" />{food.rating?.toFixed(1) || '4.5'}</span>
            <span className="flex items-center gap-1"><Clock size={12} />{food.preparationTime || 30}m</span>
          </div>
          <button
            onClick={() => addToCart(food)}
            className="bg-gradient-luxury text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function HomePage() {
  const [featuredFoods, setFeaturedFoods] = useState([])
  const [heroIdx, setHeroIdx] = useState(0)
  const [loadingFoods, setLoadingFoods] = useState(true)

  useEffect(() => {
    foodsAPI.getFeatured()
      .then(r => setFeaturedFoods(r.data.slice(0, 8)))
      .catch(() => setFeaturedFoods([]))
      .finally(() => setLoadingFoods(false))
  }, [])

  useEffect(() => {
    const t = setInterval(() => setHeroIdx(i => (i + 1) % HERO_DISHES.length), 4000)
    return () => clearInterval(t)
  }, [])

  const currentDish = HERO_DISHES[heroIdx]

  return (
    <div className="pt-16">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-gray-950 via-primary/80 to-gray-900">
        <div className="absolute inset-0">
          <motion.img
            key={currentDish.img}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.25, scale: 1 }}
            transition={{ duration: 1 }}
            src={currentDish.img}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-950/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/40 text-secondary text-sm px-4 py-2 rounded-full mb-6 font-medium">
              <Flame size={16} /> Premium Dining Experience
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="text-5xl md:text-7xl font-playfair font-bold text-white leading-tight mb-6">
              Taste the<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                Excellence
              </span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
              Discover an extraordinary culinary journey with our chef-crafted dishes made from the finest ingredients.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
              className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu"
                className="inline-flex items-center justify-center gap-2 bg-gradient-luxury text-white font-semibold px-8 py-4 rounded-xl hover:opacity-90 transition-all hover:gap-3 text-base">
                Explore Menu <ArrowRight size={18} />
              </Link>
              <Link to="/reservation"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:border-secondary hover:text-secondary transition-all text-base">
                Reserve Table
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10">
              {[['500+', 'Menu Items'], ['50K+', 'Happy Customers'], ['4.9', 'Avg Rating']].map(([val, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-secondary">{val}</div>
                  <div className="text-gray-400 text-sm">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Hero dish indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {HERO_DISHES.map((_, i) => (
            <button key={i} onClick={() => setHeroIdx(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === heroIdx ? 'bg-secondary w-6' : 'bg-white/40'}`} />
          ))}
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <p className="text-secondary font-medium mb-2">What We Offer</p>
            <h2 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">Explore Categories</h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat.name}
                initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.05, y: -4 }}>
                <Link to={`/menu?category=${cat.name}`}
                  className={`flex flex-col items-center gap-3 p-5 rounded-2xl bg-gradient-to-br ${cat.color} text-white shadow-md hover:shadow-xl transition-all`}>
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="text-sm font-semibold text-center">{cat.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Dishes ───────────────────────────────────── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-secondary font-medium mb-2">Chef's Selection</p>
              <h2 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">Featured Dishes</h2>
            </motion.div>
            <Link to="/menu" className="flex items-center gap-1 text-primary dark:text-secondary font-medium hover:gap-2 transition-all">
              View All <ChevronRight size={18} />
            </Link>
          </div>

          {loadingFoods ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
                  <div className="h-48 shimmer" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 shimmer rounded w-3/4" />
                    <div className="h-3 shimmer rounded w-full" />
                    <div className="h-3 shimmer rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredFoods.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredFoods.map((food, i) => (
                <motion.div key={food._id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <FoodCard food={food} />
                </motion.div>
              ))}
            </div>
          ) : (
            // Placeholder cards when no data
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HERO_DISHES.concat(HERO_DISHES).slice(0, 4).map((d, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all">
                  <div className="h-48 overflow-hidden">
                    <img src={d.img} alt={d.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{d.name}</h3>
                    <p className="text-gray-500 text-xs mb-3">{d.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary dark:text-secondary font-bold">₹{d.price}</span>
                      <button className="bg-gradient-luxury text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Today's Special ───────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-primary to-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/40 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Flame size={16} /> Today's Special
              </div>
              <h2 className="text-4xl font-playfair font-bold mb-4">Dal Makhani Royale</h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Slow-cooked black lentils with rich cream and aromatic spices, simmered overnight for the perfect depth of flavor. A restaurant signature.
              </p>
              <div className="flex items-center gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">₹290</div>
                  <div className="text-gray-400 text-sm">Per Serving</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">45</div>
                  <div className="text-gray-400 text-sm">Min Prep</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">4.9</div>
                  <div className="text-gray-400 text-sm">Rating</div>
                </div>
              </div>
              <Link to="/menu" className="inline-flex items-center gap-2 bg-secondary text-black font-bold px-8 py-4 rounded-xl hover:bg-amber-400 transition-colors">
                Order Now <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative">
              <div className="w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80" alt="Today's Special"
                  className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-lg">🌿</div>
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-sm">Fresh Ingredients</div>
                    <div className="text-gray-500 text-xs">Farm to Table</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <p className="text-secondary font-medium mb-2">What Customers Say</p>
            <h2 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">Guest Reviews</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <StarRating rating={t.rating} />
                <p className="text-gray-700 dark:text-gray-300 mt-4 mb-5 leading-relaxed text-sm">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-luxury rounded-full flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact / CTA ─────────────────────────────────────── */}
      <section id="about" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-secondary font-medium mb-2">Our Story</p>
              <h2 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white mb-6">
                A Legacy of Flavour Since 2010
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-4">
                RestaurantHub was born from a single dream — to bring the finest flavours of India under one roof. Founded in 2010 in the heart of Mumbai, we started as a small family kitchen and have grown into a beloved dining destination.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                Every dish we serve honours traditional recipes passed down through generations, elevated with premium ingredients and crafted by master chefs who share our passion for authentic taste.
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[['15+', 'Years of Excellence'], ['50K+', 'Happy Diners'], ['200+', 'Signature Recipes']].map(([val, label]) => (
                  <div key={label} className="text-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                    <div className="text-2xl font-bold text-primary dark:text-secondary">{val}</div>
                    <div className="text-gray-500 text-xs mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <Link to="/gallery" className="inline-flex items-center gap-2 text-primary dark:text-secondary font-semibold hover:gap-3 transition-all">
                See Our Gallery <ChevronRight size={18} />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-48 rounded-2xl overflow-hidden shadow-luxury">
                    <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80" alt="Restaurant Interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="h-32 rounded-2xl overflow-hidden shadow-soft">
                    <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80" alt="Masala Chai" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-32 rounded-2xl overflow-hidden shadow-soft">
                    <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80" alt="Paneer Tikka" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="h-48 rounded-2xl overflow-hidden shadow-luxury">
                    <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80" alt="Dining Area" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
              </div>
              {/* Floating award badge */}
              <div className="absolute -bottom-4 -right-4 bg-gradient-luxury p-4 rounded-2xl shadow-luxury text-white text-center">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-xs font-bold">Best Restaurant</div>
                <div className="text-xs opacity-80">Mumbai 2024</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Contact / CTA ─────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="text-secondary font-medium mb-2">Get In Touch</p>
              <h2 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white mb-6">Visit Us Today</h2>
              <div className="space-y-4">
                {[
                  { icon: <MapPin className="text-secondary" size={20} />, title: 'Location', value: '123 Food Street, Gourmet District, Mumbai 400001' },
                  { icon: <Phone className="text-secondary" size={20} />, title: 'Phone', value: '+91 98765 43210' },
                  { icon: <Mail className="text-secondary" size={20} />, title: 'Email', value: 'info@restauranthub.com' },
                  { icon: <Clock className="text-secondary" size={20} />, title: 'Hours', value: 'Mon – Sun: 11:00 AM – 11:00 PM' },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">{item.icon}</div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">{item.title}</div>
                      <div className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="bg-gradient-luxury rounded-3xl p-8 text-white text-center">
              <h3 className="text-3xl font-playfair font-bold mb-4">Reserve Your Table</h3>
              <p className="text-white/80 mb-8">Book your perfect dining experience in seconds</p>
              <Link to="/reservation"
                className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors text-base">
                Book Now <ArrowRight size={18} />
              </Link>
              <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
                {[['Indoor', '🪑'], ['Outdoor', '🌿'], ['Private', '🎊']].map(([label, icon]) => (
                  <div key={label} className="text-center">
                    <div className="text-2xl mb-1">{icon}</div>
                    <div className="text-sm font-medium text-white/80">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
