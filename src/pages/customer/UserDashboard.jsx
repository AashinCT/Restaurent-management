import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Package, Heart, MapPin, Star, ShoppingBag, Gift, Edit2, Save, X, Camera } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ordersAPI } from '../../utils/api'
import toast from 'react-hot-toast'

export default function UserDashboard() {
  const { user, updateProfile } = useAuth()
  const [orders, setOrders] = useState([])
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    ordersAPI.getMyOrders().then(r => setOrders(r.data.orders || [])).catch(() => {})
  }, [])

  const stats = [
    { label: 'Total Orders', value: orders.length, icon: <ShoppingBag size={20} />, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Loyalty Points', value: user?.loyaltyPoints || 0, icon: <Gift size={20} />, color: 'text-secondary', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Favorites', value: user?.favoriteItems?.length || 0, icon: <Heart size={20} />, color: 'text-red-400', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Total Spent', value: `₹${(user?.totalSpent || 0).toLocaleString('en-IN')}`, icon: <Star size={20} />, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
  ]

  const handleSave = async () => {
    setSaving(true)
    await updateProfile(form)
    setSaving(false)
    setEditing(false)
  }

  const recentOrders = orders.slice(0, 3)

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Profile Header */}
      <div className="bg-gradient-luxury py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white text-3xl font-playfair font-bold border-4 border-white/30">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <Camera size={14} className="text-black" />
              </button>
            </div>
            <div className="text-white text-center sm:text-left">
              <h1 className="text-3xl font-playfair font-bold">{user?.name}</h1>
              <p className="text-white/70 text-sm mt-1">{user?.email}</p>
              <p className="text-white/50 text-xs mt-0.5">Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 shadow-soft">
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                {s.icon}
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
              <div className="text-gray-400 text-xs mt-0.5">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Profile Edit */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-900 dark:text-white text-lg flex items-center gap-2"><User size={18} /> Profile</h2>
              {!editing ? (
                <button onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 text-sm text-primary dark:text-secondary hover:underline">
                  <Edit2 size={14} /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button onClick={handleSave} disabled={saving}
                    className="flex items-center gap-1 text-sm bg-green-500 text-white px-3 py-1.5 rounded-lg hover:bg-green-600 disabled:opacity-60">
                    <Save size={13} /> {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button onClick={() => setEditing(false)} className="p-1.5 text-gray-400 hover:text-gray-600">
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
            <div className="space-y-4">
              {[
                { key: 'name', label: 'Full Name' },
                { key: 'phone', label: 'Phone' },
              ].map(({ key, label }) => (
                <div key={key}>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium">{label}</label>
                  {editing ? (
                    <input value={form[key]} onChange={e => setForm(f => ({...f, [key]: e.target.value}))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white" />
                  ) : (
                    <p className="text-gray-800 dark:text-gray-200 text-sm px-4 py-2.5 bg-gray-50 dark:bg-gray-900 rounded-xl">{user?.[key] || '—'}</p>
                  )}
                </div>
              ))}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Email</label>
                <p className="text-gray-800 dark:text-gray-200 text-sm px-4 py-2.5 bg-gray-50 dark:bg-gray-900 rounded-xl">{user?.email}</p>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Role</label>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary dark:text-secondary text-xs font-semibold capitalize">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>

          {/* Loyalty Points */}
          <div className="bg-gradient-luxury rounded-2xl p-6 text-white">
            <h2 className="font-semibold text-lg mb-2 flex items-center gap-2"><Gift size={20} /> Loyalty Points</h2>
            <p className="text-white/70 text-sm mb-6">Earn 1 point per ₹1 spent. Redeem for discounts!</p>
            <div className="text-5xl font-bold mb-1">{(user?.loyaltyPoints || 0).toLocaleString('en-IN')}</div>
            <p className="text-white/70 text-sm">Points available</p>
            <div className="mt-6 bg-white/10 rounded-xl p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/70">Progress to next reward</span>
                <span className="font-semibold">{(user?.loyaltyPoints || 0) % 500}/500</span>
              </div>
              <div className="bg-white/20 rounded-full h-2">
                <div className="bg-white rounded-full h-2 transition-all duration-700"
                  style={{ width: `${((user?.loyaltyPoints || 0) % 500) / 500 * 100}%` }} />
              </div>
              <p className="text-white/60 text-xs mt-2">{500 - ((user?.loyaltyPoints || 0) % 500)} more points for ₹50 off</p>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white text-lg flex items-center gap-2"><Package size={18} /> Recent Orders</h2>
            <Link to="/orders" className="text-primary dark:text-secondary text-sm font-medium hover:underline">View All</Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <ShoppingBag size={36} className="mx-auto mb-3 opacity-30" />
              <p>No orders yet</p>
              <Link to="/menu" className="mt-3 inline-block bg-gradient-luxury text-white text-sm px-5 py-2 rounded-lg">Order Now</Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {recentOrders.map(order => (
                <div key={order._id} className="flex items-center justify-between p-5 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">#{order.orderNumber}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div className="text-center">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>{order.status}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white text-sm">₹{order.total?.toFixed(2)}</p>
                    <Link to={`/order-tracking/${order._id}`} className="text-primary dark:text-secondary text-xs hover:underline">Track</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Browse Menu', href: '/menu', icon: '🍽️' },
            { label: 'My Orders', href: '/orders', icon: '📦' },
            { label: 'Favorites', href: '/favorites', icon: '❤️' },
            { label: 'Reservations', href: '/reservation', icon: '📅' },
          ].map(item => (
            <Link key={item.href} to={item.href}
              className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl hover:shadow-soft hover:border-primary/30 transition-all group">
              <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
