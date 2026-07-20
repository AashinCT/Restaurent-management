import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, Star, Clock, Loader2 } from 'lucide-react'
import { foodsAPI } from '../../utils/api'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

export default function FavoritesPage() {
  const { user, removeFavorite } = useAuth()
  const { addToCart } = useCart()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const ids = user?.favoriteItems || []
    if (ids.length === 0) { setLoading(false); return }

    // Fetch ALL foods and filter by fav ids
    foodsAPI.getAll({ showAll: true, limit: 200 })
      .then(r => {
        const all = Array.isArray(r.data) ? r.data : (r.data.foods || [])
        setFoods(all.filter(f => ids.map(String).includes(String(f._id))))
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user?.favoriteItems])

  const handleRemove = async (foodId) => {
    await removeFavorite(foodId)
    setFoods(f => f.filter(x => String(x._id) !== String(foodId)))
  }

  if (loading) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
      <Loader2 className="w-10 h-10 text-secondary animate-spin" />
    </div>
  )

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Heart size={32} className="text-red-400 fill-red-400" /> My Favorites
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {foods.length} saved item{foods.length !== 1 ? 's' : ''}
          </p>
        </div>

        {foods.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="text-center py-24">
            <Heart size={64} className="mx-auto text-gray-200 dark:text-gray-700 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No favorites yet</h3>
            <p className="text-gray-400 mb-6">Click the ♥ icon on any dish to save it here</p>
            <Link to="/menu" className="inline-block bg-gradient-luxury text-white font-semibold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity">
              Browse Menu
            </Link>
          </motion.div>
        ) : (
          <AnimatePresence>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {foods.map((food, i) => (
                <motion.div key={food._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all border border-gray-100 dark:border-gray-700">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Link to={`/food/${food._id}`}>
                      <img
                        src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'}
                        alt={food.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    {/* Remove favourite */}
                    <button
                      onClick={() => handleRemove(food._id)}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/90 dark:bg-gray-900/80 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors group shadow"
                    >
                      <Heart size={16} className="text-red-500 fill-red-500 group-hover:scale-110 transition-transform" />
                    </button>
                    {/* Veg badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                        food.isVegetarian
                          ? 'bg-green-100 text-green-700 border-green-300'
                          : 'bg-red-100 text-red-700 border-red-300'
                      }`}>
                        {food.isVegetarian ? 'VEG' : 'NON-VEG'}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <Link to={`/food/${food._id}`}>
                      <h3 className="font-semibold text-gray-900 dark:text-white hover:text-primary dark:hover:text-secondary transition-colors mb-1 line-clamp-1">
                        {food.name}
                      </h3>
                    </Link>
                    <p className="text-gray-400 text-xs line-clamp-2 mb-3">{food.description}</p>

                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Star size={11} className="text-secondary fill-secondary" />
                        {food.rating?.toFixed(1) || '4.5'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {food.preparationTime || 30}m
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary dark:text-secondary">₹{food.price}</span>
                      <button
                        onClick={() => {
                          if (!food.isAvailable) return toast.error('Item currently unavailable')
                          addToCart(food)
                        }}
                        disabled={!food.isAvailable}
                        className="flex items-center gap-1.5 bg-gradient-luxury text-white text-xs font-semibold px-3 py-2 rounded-full hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <ShoppingCart size={12} />
                        {food.isAvailable ? 'Add' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}
