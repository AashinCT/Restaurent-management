import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, Clock, Flame, ShoppingCart, Heart, Share2, Minus, Plus, ChevronRight } from 'lucide-react'
import { foodsAPI, reviewsAPI } from '../../utils/api'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function FoodDetailsPage() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { isAuthenticated, user, addFavorite, removeFavorite } = useAuth()
  const [food, setFood] = useState(null)
  const [reviews, setReviews] = useState([])
  const [qty, setQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('description')
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' })
  const [submitting, setSubmitting] = useState(false)

  const isFav = user?.favoriteItems?.includes(id)

  useEffect(() => {
    Promise.all([
      foodsAPI.getOne(id),
      reviewsAPI.getAll({ foodId: id, status: 'approved' })
    ]).then(([fRes, rRes]) => {
      setFood(fRes.data.data.food)
      setReviews(Array.isArray(rRes.data.data) ? rRes.data.data : (rRes.data.data?.reviews || []))
    }).catch(() => {}).finally(() => setLoading(false))
  }, [id])

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(food)
    toast.success(`${qty}x ${food.name} added to cart!`)
  }

  const submitReview = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) return toast.error('Please login to submit a review')
    if (!reviewForm.comment.trim()) return toast.error('Please write a comment')
    setSubmitting(true)
    try {
      await reviewsAPI.create({ foodId: id, ...reviewForm, customerName: user.name })
      toast.success('Review submitted! Pending approval.')
      setReviewForm({ rating: 5, comment: '' })
    } catch { toast.error('Failed to submit review') }
    finally { setSubmitting(false) }
  }

  if (loading) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!food) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center gap-4">
      <div className="text-6xl">🍽️</div>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">Food item not found</h2>
      <Link to="/menu" className="text-primary dark:text-secondary hover:underline flex items-center gap-1">
        <ArrowLeft size={16} /> Back to Menu
      </Link>
    </div>
  )

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Link to="/" className="hover:text-primary dark:hover:text-secondary">Home</Link>
          <ChevronRight size={14} />
          <Link to="/menu" className="hover:text-primary dark:hover:text-secondary">Menu</Link>
          <ChevronRight size={14} />
          <span className="text-gray-900 dark:text-white font-medium truncate">{food.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            className="relative rounded-3xl overflow-hidden shadow-luxury aspect-square max-h-[500px]">
            <img src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'}
              alt={food.name} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className={`text-sm font-bold px-3 py-1 rounded-full border ${food.isVegetarian ? 'bg-green-100 text-green-700 border-green-300' : 'bg-red-100 text-red-700 border-red-300'}`}>
                {food.isVegetarian ? '🌿 VEG' : '🍖 NON-VEG'}
              </span>
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              {isAuthenticated && (
                <button onClick={() => isFav ? removeFavorite(id) : addFavorite(id)}
                  className="w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition-colors">
                  <Heart size={18} className={isFav ? 'text-red-500 fill-red-500' : 'text-gray-600'} />
                </button>
              )}
              <button onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!') }}
                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition-colors">
                <Share2 size={18} className="text-gray-600" />
              </button>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary px-3 py-1 rounded-full font-medium">
                  {food.category}
                </span>
                {food.isFeatured && <span className="text-xs bg-secondary text-black px-3 py-1 rounded-full font-bold">⭐ Featured</span>}
              </div>
              <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white mb-3">{food.name}</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">{food.description}</p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={16} className={s <= Math.round(food.rating || 0) ? 'text-secondary fill-secondary' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-gray-700 dark:text-gray-300 font-medium text-sm">{food.rating?.toFixed(1) || '4.5'}</span>
                <span className="text-gray-400 text-sm">({reviews.length} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                <Clock size={15} />{food.preparationTime || 30} min
              </div>
              {food.spicyLevel > 0 && (
                <div className="flex items-center gap-1 text-sm">
                  {[...Array(food.spicyLevel)].map((_, i) => <Flame key={i} size={14} className="text-orange-500 fill-orange-500" />)}
                </div>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-primary dark:text-secondary">₹{food.price}</span>
              {food.calories > 0 && <span className="text-gray-400 text-sm">{food.calories} kcal</span>}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-bold text-gray-900 dark:text-white">{qty}</span>
                <button onClick={() => setQty(q => q + 1)}
                  className="w-9 h-9 rounded-lg bg-white dark:bg-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm">
                  <Plus size={16} />
                </button>
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart} disabled={!food.isAvailable}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-luxury text-white font-bold py-3.5 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-40">
                <ShoppingCart size={20} />
                {food.isAvailable ? `Add ${qty} to Cart – ₹${food.price * qty}` : 'Out of Stock'}
              </motion.button>
            </div>

            {/* Tabs */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <div className="flex gap-4 mb-4">
                {['description', 'ingredients'].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`text-sm font-semibold pb-2 border-b-2 transition-colors capitalize ${
                      activeTab === tab ? 'border-primary text-primary dark:border-secondary dark:text-secondary' : 'border-transparent text-gray-400 hover:text-gray-600'
                    }`}>
                    {tab}
                  </button>
                ))}
              </div>
              {activeTab === 'description' ? (
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{food.description || 'No description available.'}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {(food.ingredients || []).map((ing, i) => (
                    <span key={i} className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs px-3 py-1.5 rounded-full font-medium">
                      {ing}
                    </span>
                  ))}
                  {(!food.ingredients || food.ingredients.length === 0) && (
                    <p className="text-gray-400 text-sm">No ingredients listed.</p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Reviews */}
        <div className="mt-16">
          <h2 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Review Form */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Write a Review</h3>
                {isAuthenticated ? (
                  <form onSubmit={submitReview} className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">Your Rating</label>
                      <div className="flex gap-2">
                        {[1,2,3,4,5].map(s => (
                          <button key={s} type="button" onClick={() => setReviewForm(f => ({ ...f, rating: s }))}
                            className="transition-transform hover:scale-110">
                            <Star size={24} className={s <= reviewForm.rating ? 'text-secondary fill-secondary' : 'text-gray-300'} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea value={reviewForm.comment} onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
                      placeholder="Share your experience..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:outline-none focus:border-secondary resize-none" />
                    <button type="submit" disabled={submitting}
                      className="w-full bg-gradient-luxury text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60">
                      {submitting ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Login to write a review</p>
                    <Link to="/login" className="bg-gradient-luxury text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 transition-opacity">
                      Sign In
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-2 space-y-4">
              {reviews.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Star size={40} className="mx-auto mb-3 opacity-30" />
                  <p>No reviews yet. Be the first!</p>
                </div>
              ) : reviews.map((r, i) => (
                <motion.div key={r._id || i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-luxury rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {r.customerName?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white text-sm">{r.customerName || 'Anonymous'}</p>
                        <p className="text-gray-400 text-xs">{new Date(r.createdAt).toLocaleDateString('en-IN')}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={14} className={s <= r.rating ? 'text-secondary fill-secondary' : 'text-gray-300'} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{r.comment}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
