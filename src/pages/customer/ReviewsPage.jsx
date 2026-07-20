import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Star, ThumbsUp, Loader2 } from 'lucide-react'
import { reviewsAPI } from '../../utils/api'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

function StarInput({ value, onChange }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex gap-2">
      {[1,2,3,4,5].map(s => (
        <button key={s} type="button"
          onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}
          onClick={() => onChange(s)}
          className="transition-transform hover:scale-110">
          <Star size={28} className={(hover || value) >= s ? 'text-secondary fill-secondary' : 'text-gray-300 dark:text-gray-600'} />
        </button>
      ))}
    </div>
  )
}

export default function ReviewsPage() {
  const { isAuthenticated, user } = useAuth()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ rating: 5, comment: '', customerName: '' })
  const [submitting, setSubmitting] = useState(false)
  const [filterRating, setFilterRating] = useState(0)

  useEffect(() => {
    reviewsAPI.getAll({ status: 'approved' })
      .then(r => setReviews(Array.isArray(r.data) ? r.data : r.data?.reviews || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const name = user?.name || form.customerName
    if (!name.trim()) return toast.error('Please enter your name')
    if (!form.comment.trim()) return toast.error('Please write a comment')
    setSubmitting(true)
    try {
      await reviewsAPI.create({ ...form, customerName: name })
      toast.success('Review submitted! It will appear after approval.')
      setForm({ rating: 5, comment: '', customerName: '' })
    } catch { toast.error('Failed to submit review') }
    finally { setSubmitting(false) }
  }

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0'

  const filtered = filterRating > 0 ? reviews.filter(r => r.rating === filterRating) : reviews

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <div className="bg-gradient-luxury text-white py-16 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-4">Guest Reviews</motion.h1>
        <p className="text-white/80">Real experiences from our valued guests</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary dark:text-secondary">{avgRating}</div>
              <div className="flex justify-center mt-2 mb-1 gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={20} className={s <= Math.round(Number(avgRating)) ? 'text-secondary fill-secondary' : 'text-gray-300'} />
                ))}
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary dark:text-secondary">{reviews.length}</div>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-3">Total Reviews</p>
            </div>
            <div>
              {[5,4,3,2,1].map(n => {
                const count = reviews.filter(r => r.rating === n).length
                const pct = reviews.length ? (count / reviews.length) * 100 : 0
                return (
                  <div key={n} className="flex items-center gap-3 mb-1.5">
                    <span className="text-xs text-gray-500 w-2">{n}</span>
                    <Star size={12} className="text-secondary fill-secondary shrink-0" />
                    <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div className="bg-secondary h-full rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 w-4">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Review Form */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 sticky top-20">
              <h2 className="font-semibold text-gray-900 dark:text-white mb-5 text-lg">Share Your Experience</h2>
              {isAuthenticated ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-500 mb-2 font-medium">Your Rating</label>
                    <StarInput value={form.rating} onChange={v => setForm(f => ({...f, rating: v}))} />
                    <p className="text-xs text-gray-400 mt-1">
                      {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][form.rating]}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1.5 font-medium">Your Review</label>
                    <textarea value={form.comment} onChange={e => setForm(f => ({...f, comment: e.target.value}))}
                      placeholder="Tell others about your experience..."
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none focus:border-secondary resize-none text-gray-900 dark:text-white" />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-luxury text-white font-semibold py-3 rounded-xl hover:opacity-90 disabled:opacity-60">
                    {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting...</> : 'Submit Review'}
                  </button>
                </form>
              ) : (
                <div className="text-center py-6">
                  <Star size={40} className="mx-auto text-gray-300 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Login to write a review</p>
                  <Link to="/login" className="bg-gradient-luxury text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:opacity-90 inline-block">
                    Sign In
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2">
            {/* Filter */}
            <div className="flex gap-2 mb-5 flex-wrap">
              <button onClick={() => setFilterRating(0)}
                className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${!filterRating ? 'bg-gradient-luxury text-white border-transparent' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
                All ({reviews.length})
              </button>
              {[5,4,3,2,1].map(n => (
                <button key={n} onClick={() => setFilterRating(filterRating === n ? 0 : n)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border flex items-center gap-1 transition-colors ${
                    filterRating === n ? 'bg-gradient-luxury text-white border-transparent' : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                  }`}>
                  <Star size={10} className="fill-current" /> {n}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <ThumbsUp size={40} className="mx-auto mb-3 opacity-30" />
                <p>No reviews yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((r, i) => (
                  <motion.div key={r._id || i}
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-gradient-luxury rounded-full flex items-center justify-center text-white font-bold">
                          {r.customerName?.charAt(0)?.toUpperCase() || 'U'}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">{r.customerName || 'Anonymous'}</p>
                          <p className="text-gray-400 text-xs">{new Date(r.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={15} className={s <= r.rating ? 'text-secondary fill-secondary' : 'text-gray-300'} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{r.comment}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
