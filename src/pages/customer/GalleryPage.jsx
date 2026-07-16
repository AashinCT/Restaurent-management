import { motion } from 'framer-motion'
import { useState } from 'react'
import { X } from 'lucide-react'

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    { id: 1, category: 'food', emoji: '🍝', title: 'Pasta Carbonara' },
    { id: 2, category: 'food', emoji: '🍣', title: 'Sushi Platter' },
    { id: 3, category: 'interior', emoji: '🏠', title: 'Restaurant Interior' },
    { id: 4, category: 'food', emoji: '🥘', title: 'Paella' },
    { id: 5, category: 'chef', emoji: '👨‍🍳', title: 'Chef at Work' },
    { id: 6, category: 'food', emoji: '🍰', title: 'Dessert Showcase' },
    { id: 7, category: 'interior', emoji: '🪑', title: 'Dining Area' },
    { id: 8, category: 'food', emoji: '🍷', title: 'Wine Selection' },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-playfair font-bold mb-4">Gallery</h1>
          <p className="text-xl text-gray-600">Experience the beauty of our restaurant</p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {images.map((img, idx) => (
            <motion.div
              key={img.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(img)}
              className="bg-gradient-luxury rounded-xl overflow-hidden cursor-pointer shadow-soft hover:shadow-luxury transition-all aspect-square flex items-center justify-center text-7xl"
            >
              {img.emoji}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-2xl p-8 max-w-2xl w-full"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-playfair font-bold">{selectedImage.title}</h2>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="w-full h-96 bg-gradient-luxury rounded-lg flex items-center justify-center text-9xl mb-6">
              {selectedImage.emoji}
            </div>
            <p className="text-gray-600">{selectedImage.category.toUpperCase()}</p>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
