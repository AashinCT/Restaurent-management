import { useState, useEffect } from 'react'
import { Star, Check, X, Trash2, Search } from 'lucide-react'
import { reviewsAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = ['All', 'pending', 'approved', 'rejected']

export default function ReviewManagement() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => {
    reviewsAPI.getAll({})
      .then(r => setReviews(Array.isArray(r.data) ? r.data : r.data?.reviews || []))
      .catch(() => {}).finally(() => setLoading(false))
  }, [])

  const handleApprove = async (id) => {
    try {
      await reviewsAPI.approve(id)
      setReviews(r => r.map(rev => rev._id === id ? { ...rev, status: 'approved' } : rev))
      toast.success('Review approved')
    } catch { toast.error('Failed') }
  }

  const handleReject = async (id) => {
    try {
      await reviewsAPI.reject(id)
      setReviews(r => r.map(rev => rev._id === id ? { ...rev, status: 'rejected' } : rev))
      toast.success('Review rejected')
    } catch { toast.error('Failed') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return
    try {
      await reviewsAPI.delete(id)
      setReviews(r => r.filter(rev => rev._id !== id))
      toast.success('Review deleted')
    } catch { toast.error('Failed') }
  }

  const filtered = reviews.filter(r => {
    const matchStatus = statusFilter === 'All' || r.status === statusFilter
    const matchSearch = !search || r.customerName?.toLowerCase().includes(search.toLowerCase()) || r.comment?.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const counts = STATUS_OPTIONS.slice(1).reduce((acc, s) => ({...acc, [s]: reviews.filter(r => r.status === s).length}), {})

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Review Management</h1>

      <div className="grid grid-cols-3 gap-4">
        {[['Pending', 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 text-yellow-700'], ['Approved', 'bg-green-50 dark:bg-green-900/10 border-green-200 text-green-700'], ['Rejected', 'bg-red-50 dark:bg-red-900/10 border-red-200 text-red-700']].map(([s, cls]) => (
          <div key={s} className={`p-4 rounded-xl border ${cls}`}>
            <div className="text-2xl font-bold">{counts[s.toLowerCase()]}</div>
            <div className="text-sm mt-0.5">{s}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search reviews..."
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none w-56 text-gray-900 dark:text-white" />
        </div>
        {STATUS_OPTIONS.map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all ${statusFilter === s ? 'bg-gradient-luxury text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {loading ? (
          [...Array(4)].map((_, i) => <div key={i} className="h-24 shimmer rounded-2xl" />)
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <Star size={36} className="mx-auto mb-3 opacity-30" />
            <p>No reviews found</p>
          </div>
        ) : filtered.map(review => (
          <div key={review._id}
            className={`bg-white dark:bg-gray-800 rounded-2xl p-5 border transition-colors ${
              review.status === 'pending' ? 'border-yellow-200 dark:border-yellow-700' :
              review.status === 'approved' ? 'border-gray-100 dark:border-gray-700' :
              'border-red-200 dark:border-red-700 opacity-70'
            }`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 bg-gradient-luxury rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {review.customerName?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{review.customerName || 'Anonymous'}</p>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(s => <Star key={s} size={12} className={s <= review.rating ? 'text-secondary fill-secondary' : 'text-gray-300'} />)}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${
                      review.status === 'approved' ? 'bg-green-100 text-green-700' :
                      review.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>{review.status}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mt-2 leading-relaxed">{review.comment}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(review.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
              </div>
              <div className="flex gap-1.5 shrink-0">
                {review.status !== 'approved' && (
                  <button onClick={() => handleApprove(review._id)}
                    className="p-2 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg" title="Approve">
                    <Check size={15} />
                  </button>
                )}
                {review.status !== 'rejected' && (
                  <button onClick={() => handleReject(review._id)}
                    className="p-2 text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg" title="Reject">
                    <X size={15} />
                  </button>
                )}
                <button onClick={() => handleDelete(review._id)}
                  className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg" title="Delete">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
