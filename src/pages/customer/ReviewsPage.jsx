import { motion } from 'framer-motion'
import { Star, MessageSquare } from 'lucide-react'

export default function ReviewsPage() {
  const reviews = [
    { id: 1, name: 'John Doe', rating: 5, text: 'Amazing experience! The food was delicious.', avatar: '👨' },
    { id: 2, name: 'Jane Smith', rating: 5, text: 'Best restaurant in town! Highly recommended.', avatar: '👩' },
    { id: 3, name: 'Mike Johnson', rating: 4, text: 'Great food and service. Will visit again!', avatar: '👨‍💼' },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-12"
        >
          Customer Reviews
        </motion.h1>

        <div className="space-y-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-soft hover:shadow-luxury transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center text-xl">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-gray-500">Verified Customer</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < review.rating ? 'fill-secondary text-secondary' : 'text-gray-300'}
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4">{review.text}</p>
              <button className="flex items-center gap-2 text-primary hover:gap-3 transition-all">
                <MessageSquare size={16} />
                Reply
              </button>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="w-full mt-8 bg-gradient-luxury text-white py-4 rounded-lg font-semibold hover:shadow-luxury transition-all"
        >
          Write a Review
        </motion.button>
      </div>
    </div>
  )
}
