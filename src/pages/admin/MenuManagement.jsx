import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Search, ToggleLeft, ToggleRight, X, Save, Upload } from 'lucide-react'
import { foodsAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const CATEGORIES = ['Starters', 'Main Course', 'Chinese', 'Indian', 'Biryani', 'Desserts', 'Beverages']
const EMPTY_FORM = { name: '', description: '', category: 'Starters', price: '', image: '', isVegetarian: false, calories: '', preparationTime: 30, ingredients: '', isAvailable: true, isFeatured: false, spicyLevel: 0 }

function FoodModal({ food, onClose, onSave }) {
  const [form, setForm] = useState(food || EMPTY_FORM)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    if (!form.name.trim() || !form.price) return toast.error('Name and price are required')
    setSaving(true)
    try {
      const payload = { ...form, price: Number(form.price), calories: Number(form.calories) || 0,
        ingredients: typeof form.ingredients === 'string' ? form.ingredients.split(',').map(s => s.trim()).filter(Boolean) : form.ingredients }
      await onSave(payload)
      onClose()
    } catch { } finally { setSaving(false) }
  }

  const inp = `w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white`

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-2xl my-4 shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{food ? 'Edit Food Item' : 'Add New Food'}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><X size={18} /></button>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs text-gray-500 mb-1 font-medium">Food Name *</label>
            <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Butter Chicken" className={inp} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-gray-500 mb-1 font-medium">Description</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={3} className={`${inp} resize-none`} placeholder="Describe this dish..." />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1 font-medium">Category</label>
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className={inp}>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1 font-medium">Price (₹) *</label>
            <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="0" className={inp} />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1 font-medium">Calories</label>
            <input type="number" value={form.calories} onChange={e => setForm({...form, calories: e.target.value})} placeholder="0" className={inp} />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1 font-medium">Prep Time (min)</label>
            <input type="number" value={form.preparationTime} onChange={e => setForm({...form, preparationTime: Number(e.target.value)})} className={inp} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-gray-500 mb-1 font-medium">Image URL</label>
            <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..." className={inp} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-gray-500 mb-1 font-medium">Ingredients (comma-separated)</label>
            <input value={typeof form.ingredients === 'string' ? form.ingredients : form.ingredients?.join(', ')} onChange={e => setForm({...form, ingredients: e.target.value})} placeholder="chicken, tomato, cream, spices" className={inp} />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1 font-medium">Spicy Level (0–5)</label>
            <input type="range" min={0} max={5} value={form.spicyLevel || 0} onChange={e => setForm({...form, spicyLevel: Number(e.target.value)})} className="w-full accent-orange-500" />
            <div className="flex justify-between text-xs text-gray-400 mt-0.5">
              <span>Mild</span><span className="font-medium text-orange-500">{'🌶️'.repeat(form.spicyLevel||0)}</span><span>Hot</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 justify-center">
            {[
              { key: 'isVegetarian', label: 'Vegetarian', color: 'text-green-600' },
              { key: 'isAvailable', label: 'Available', color: 'text-blue-600' },
              { key: 'isFeatured', label: 'Featured', color: 'text-secondary' },
            ].map(({ key, label, color }) => (
              <label key={key} className="flex items-center gap-3 cursor-pointer">
                <div onClick={() => setForm(f => ({...f, [key]: !f[key]}))}
                  className={`w-10 h-6 rounded-full transition-colors flex items-center px-1 ${form[key] ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <motion.div animate={{ x: form[key] ? 16 : 0 }}
                    className="w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
                <span className={`text-sm font-medium ${color}`}>{label}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex gap-3 p-6 border-t border-gray-100 dark:border-gray-700">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-luxury text-white py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 disabled:opacity-60">
            {saving ? 'Saving...' : <><Save size={15} /> {food ? 'Update' : 'Add Food'}</>}
          </button>
        </div>
      </motion.div>
    </div>
  )
}

export default function MenuManagement() {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [modal, setModal] = useState(null) // null | 'add' | food object

  useEffect(() => {
    fetchFoods()
  }, [])

  const fetchFoods = async () => {
    setLoading(true)
    try {
      const { data } = await foodsAPI.getAll({ showAll: true, limit: 200 })
      // Handle both array and { data: { foods } } shape
      setFoods(Array.isArray(data) ? data : Array.isArray(data.data) ? data.data : (data.data?.foods || []))
    } catch { } finally { setLoading(false) }
  }

  const handleSave = async (payload) => {
    try {
      if (modal && modal._id) {
        await foodsAPI.update(modal._id, payload)
        toast.success('Food updated!')
      } else {
        await foodsAPI.create(payload)
        toast.success('Food added!')
      }
      fetchFoods()
    } catch (err) { toast.error(err.response?.data?.error || 'Error saving food') }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this food item?')) return
    try { await foodsAPI.delete(id); setFoods(f => f.filter(x => x._id !== id)); toast.success('Deleted') }
    catch { toast.error('Delete failed') }
  }

  const toggleAvailability = async (food) => {
    try {
      await foodsAPI.update(food._id, { isAvailable: !food.isAvailable })
      setFoods(f => f.map(x => x._id === food._id ? { ...x, isAvailable: !x.isAvailable } : x))
    } catch { toast.error('Failed to update') }
  }

  const filtered = foods.filter(f => {
    const matchSearch = !search || f.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = categoryFilter === 'All' || f.category === categoryFilter
    return matchSearch && matchCat
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Menu Management</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{foods.length} items total</p>
        </div>
        <button onClick={() => setModal(true)}
          className="flex items-center gap-2 bg-gradient-luxury text-white font-semibold px-5 py-2.5 rounded-xl hover:opacity-90">
          <Plus size={18} /> Add Food Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search foods..."
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white w-60" />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {['All', ...CATEGORIES].map(c => (
            <button key={c} onClick={() => setCategoryFilter(c)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${categoryFilter === c ? 'bg-gradient-luxury text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-3">
            {[...Array(6)].map((_, i) => <div key={i} className="h-14 shimmer rounded-lg" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p>No food items found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Food</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Category</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Price</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filtered.map(food => (
                  <tr key={food._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                          <img src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80'} alt={food.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white text-sm">{food.name}</p>
                          <span className={`text-xs ${food.isVegetarian ? 'text-green-600' : 'text-red-500'}`}>{food.isVegetarian ? '🌿 Veg' : '🍖 Non-Veg'}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full">{food.category}</span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white text-sm">₹{food.price}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleAvailability(food)}
                        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                          food.isAvailable ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700'
                        }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${food.isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                        {food.isAvailable ? 'Available' : 'Out of Stock'}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => setModal(food)}
                          className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                          <Edit2 size={15} />
                        </button>
                        <button onClick={() => handleDelete(food._id)}
                          className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <FoodModal food={modal === true ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />
        )}
      </AnimatePresence>
    </div>
  )
}
