import { motion } from 'framer-motion'
import { Star, Eye, EyeOff, Trash2, MessageSquare } from 'lucide-react'

export default function ReviewManagement() {
  const reviews = [
    { id: 1, author: 'John Doe', rating: 5, text: 'Amazing experience!', status: 'Published', date: 'Jan 15' },
    { id: 2, author: 'Jane Smith', rating: 4, text: 'Great service', status: 'Pending', date: 'Jan 14' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Review Management</h1>
        <p className="text-gray-500 mt-2">Manage customer reviews</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Reviews', value: '324' },
          { label: 'Published', value: '312' },
          { label: 'Pending', value: '8' },
          { label: 'Avg Rating', value: '4.7' },
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-white p-4 rounded-lg shadow-soft">
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        {reviews.map((review, idx) => (
          <motion.div key={review.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-white p-6 rounded-lg shadow-soft">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-lg">{review.author}</p>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < review.rating ? 'fill-secondary text-secondary' : 'text-gray-300'} />
                  ))}
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                review.status === 'Published'
                  ? 'bg-success/10 text-success'
                  : 'bg-warning/10 text-warning'
              }`}>{review.status}</span>
            </div>
            <p className="text-gray-600 mb-4">{review.text}</p>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-blue-100 text-blue-600 rounded"><Eye size={18} /></button>
              <button className="p-2 hover:bg-gray-100 rounded"><MessageSquare size={18} /></button>
              <button className="p-2 hover:bg-red-100 text-red-600 rounded"><Trash2 size={18} /></button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
