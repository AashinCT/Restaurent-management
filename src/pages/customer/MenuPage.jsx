import { useState, useEffect, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, Star, Clock, Flame, Heart, ShoppingCart, X, ChevronDown } from 'lucide-react'
import { foodsAPI } from '../../utils/api'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

const CATEGORIES = ['All', 'Starters', 'Main Course', 'Chinese', 'Indian', 'Biryani', 'Desserts', 'Beverages']
const SORT_OPTIONS = [
  { label: 'Popular', value: 'rating' },
  { label: 'Price: Low to High', value: 'price-low' },
  { label: 'Price: High to Low', value: 'price-high' },
  { label: 'Newest', value: 'newest' },
]

function FoodCard({ food }) {
  const { addToCart } = useCart()
  const { isAuthenticated, user, addFavorite, removeFavorite } = useAuth()
  const isFav = user?.favoriteItems?.includes(food._id)

  return (
    <motion.div layout whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all border border-gray-100 dark:border-gray-700 group">
      <Link to={`/food/${food._id}`} className="block relative h-52 overflow-hidden">
        <img src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'}
          alt={food.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${food.isVegetarian ? 'bg-green-100 text-green-700 border-green-300' : 'bg-red-100 text-red-700 border-red-300'}`}>
            {food.isVegetarian ? 'VEG' : 'NON-VEG'}
          </span>
          {food.spicyLevel > 3 && (
            <span className="bg-orange-100 text-orange-700 border border-orange-300 text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Flame size={10} /> Spicy
            </span>
          )}
        </div>
        {!food.isAvailable && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">Out of Stock</span>
          </div>
        )}
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link to={`/food/${food._id}`}>
            <h3 className="font-semibold text-gray-900 dark:text-white hover:text-primary dark:hover:text-secondary transition-colors">{food.name}</h3>
          </Link>
          {isAuthenticated && (
            <button onClick={() => isFav ? removeFavorite(food._id) : addFavorite(food._id)}
              className={`shrink-0 p-1 rounded-full transition-colors ${isFav ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}>
              <Heart size={16} className={isFav ? 'fill-red-500' : ''} />
            </button>
          )}
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 mb-3">{food.description}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><Star size={12} className="text-secondary fill-secondary" />{food.rating?.toFixed(1) || '4.5'}</span>
          <span className="flex items-center gap-1"><Clock size={12} />{food.preparationTime || 30}m</span>
          {food.calories > 0 && <span>{food.calories} kcal</span>}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary dark:text-secondary">₹{food.price}</span>
          <button onClick={() => food.isAvailable && addToCart(food)} disabled={!food.isAvailable}
            className="flex items-center gap-1.5 bg-gradient-luxury text-white text-xs font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed">
            <ShoppingCart size={13} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All')
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sortBy, setSortBy] = useState('rating')
  const [vegOnly, setVegOnly] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [page, setPage] = useState(1)
  const PER_PAGE = 12

  const fetchFoods = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      if (activeCategory !== 'All') params.category = activeCategory
      if (search) params.search = search
      params.sortBy = sortBy
      const { data } = await foodsAPI.getAll(params)
      // Handle both old array response and new { data: { foods, total } } shape
      let result = Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : (data.data?.foods || [])
      if (vegOnly) result = result.filter(f => f.isVegetarian)
      setFoods(result)
      setPage(1)
    } catch {
      setFoods([])
    } finally {
      setLoading(false)
    }
  }, [activeCategory, search, sortBy, vegOnly])

  useEffect(() => { fetchFoods() }, [fetchFoods])

  const paginatedFoods = foods.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalPages = Math.ceil(foods.length / PER_PAGE)

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <div className="bg-gradient-luxury py-16 text-white text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-4">Our Menu</motion.h1>
        <p className="text-white/80 text-lg">Explore {foods.length}+ handcrafted dishes</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search + Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search dishes, ingredients..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-secondary transition-colors" />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-secondary cursor-pointer">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Veg Filter */}
          <button onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border font-medium text-sm transition-colors ${
              vegOnly ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}>
            🌿 Veg Only
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-luxury text-white shadow-md'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Showing {paginatedFoods.length} of {foods.length} items
          </p>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
                <div className="h-52 shimmer" />
                <div className="p-4 space-y-2">
                  <div className="h-4 shimmer rounded w-3/4" />
                  <div className="h-3 shimmer rounded" />
                  <div className="h-8 shimmer rounded mt-3" />
                </div>
              </div>
            ))}
          </div>
        ) : paginatedFoods.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No dishes found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All'); setVegOnly(false) }}
              className="mt-4 text-primary dark:text-secondary hover:underline text-sm font-medium">
              Clear all filters
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedFoods.map(food => <FoodCard key={food._id} food={food} />)}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:border-primary dark:hover:border-secondary transition-colors">
              Previous
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  page === i + 1
                    ? 'bg-gradient-luxury text-white'
                    : 'border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary'
                }`}>
                {i + 1}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 disabled:opacity-40 hover:border-primary dark:hover:border-secondary transition-colors">
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
