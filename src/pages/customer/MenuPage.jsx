import { motion } from 'framer-motion'
import { Search, Filter, ShoppingCart, Heart } from 'lucide-react'
import { useState } from 'react'

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['All', 'Appetizers', 'Main Course', 'Desserts', 'Beverages']
  
  const foods = [
    { id: 1, name: 'Premium Steak', category: 'Main Course', price: 45, rating: 4.8, image: '🥩' },
    { id: 2, name: 'Fresh Salmon', category: 'Main Course', price: 42, rating: 4.9, image: '🐟' },
    { id: 3, name: 'Caesar Salad', category: 'Appetizers', price: 15, rating: 4.7, image: '🥗' },
    { id: 4, name: 'Chocolate Cake', category: 'Desserts', price: 12, rating: 4.6, image: '🍰' },
    { id: 5, name: 'Premium Wine', category: 'Beverages', price: 35, rating: 4.8, image: '🍷' },
    { id: 6, name: 'Lobster Risotto', category: 'Main Course', price: 52, rating: 4.9, image: '🦞' },
  ]

  const filteredFoods = foods.filter(food => 
    (selectedCategory === 'all' || food.category === selectedCategory) &&
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-playfair font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-gray-600">Discover our exclusive culinary collection</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <div className="md:col-span-2 relative">
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-3 rounded-lg border-2 border-gray-300 focus:border-primary focus:outline-none"
            />
            <Search className="absolute right-4 top-3.5 text-gray-400" size={20} />
          </div>
          <button className="bg-white border-2 border-gray-300 px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:border-primary transition-colors">
            <Filter size={20} />
            Filters
          </button>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 mb-12 overflow-x-auto pb-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat.toLowerCase())}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.toLowerCase()
                  ? 'bg-gradient-luxury text-white shadow-luxury'
                  : 'bg-white border-2 border-gray-200 hover:border-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredFoods.map((food, idx) => (
            <motion.div
              key={food.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-luxury transition-all cursor-pointer group"
            >
              {/* Image */}
              <div className="h-56 bg-gradient-luxury flex items-center justify-center text-7xl relative overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  {food.image}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-playfair font-bold flex-1">{food.name}</h3>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Heart size={20} className="text-gray-400 hover:text-primary transition-colors" />
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-3">{food.category}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-bold text-primary">${food.price}</span>
                  <div className="text-sm font-semibold">⭐ {food.rating}</div>
                </div>
                <button className="w-full bg-gradient-luxury text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-luxury transition-all group-hover:scale-105">
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
