import { motion } from 'framer-motion'
import { ShoppingCart, Trash2, Heart } from 'lucide-react'

export default function FavoritesPage() {
  const favorites = [
    { id: 1, name: 'Premium Steak', price: 45, rating: 4.8 },
    { id: 2, name: 'Fresh Salmon', price: 42, rating: 4.9 },
    { id: 3, name: 'Lobster Risotto', price: 52, rating: 4.9 },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-12"
        >
          My Favorites
        </motion.h1>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {favorites.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-lg shadow-soft hover:shadow-luxury transition-all overflow-hidden group"
            >
              <div className="h-48 bg-gradient-luxury flex items-center justify-center text-6xl">
                🍽️
              </div>
              <div className="p-6">
                <h3 className="text-xl font-playfair font-bold mb-2">{item.name}</h3>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-primary">${item.price}</span>
                  <span className="text-sm font-semibold">⭐ {item.rating}</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-gradient-luxury text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all">
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                  <button className="p-2 border-2 border-gray-300 rounded-lg hover:border-danger transition-colors">
                    <Trash2 size={18} className="text-danger" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
