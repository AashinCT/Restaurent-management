import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Star, Clock, Flame } from 'lucide-react'

export default function FoodDetailsPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-96 bg-gradient-luxury rounded-2xl flex items-center justify-center text-9xl"
          >
            🥩
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl font-playfair font-bold mb-4">Premium Steak</h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-secondary text-secondary" />
                ))}
              </div>
              <span className="text-gray-600">(128 reviews)</span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="text-4xl font-bold text-primary">$45</div>
              <span className="text-sm text-gray-500 line-through">$55</span>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <Clock size={24} className="mx-auto mb-2 text-primary" />
                <div className="text-sm font-semibold">25 mins</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <Flame size={24} className="mx-auto mb-2 text-orange-500" />
                <div className="text-sm font-semibold">450 cal</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <Star size={24} className="mx-auto mb-2 text-yellow-500" />
                <div className="text-sm font-semibold">4.8/5</div>
              </div>
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Premium grade beef steak, perfectly seared and cooked to perfection. Served with seasonal vegetables and special sauce.
            </p>

            {/* Ingredients */}
            <div className="mb-8">
              <h3 className="font-playfair font-bold text-lg mb-4">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {['Prime Beef', 'Butter', 'Garlic', 'Rosemary', 'Thyme'].map(ing => (
                  <span key={ing} className="bg-gray-100 px-4 py-2 rounded-full text-sm">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-semibold">Quantity:</span>
              <div className="flex items-center border-2 border-gray-300 rounded-lg">
                <button className="px-4 py-2 hover:bg-gray-100">−</button>
                <span className="px-6 py-2 border-l border-r">1</span>
                <button className="px-4 py-2 hover:bg-gray-100">+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button className="flex-1 bg-gradient-luxury text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-luxury transition-all">
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:border-primary transition-colors">
                <Heart size={20} />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h2 className="text-3xl font-playfair font-bold mb-8">Customer Reviews</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-soft">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold">John Doe</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={14} className="fill-secondary text-secondary" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600">Absolutely delicious! The steak was cooked perfectly.</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
