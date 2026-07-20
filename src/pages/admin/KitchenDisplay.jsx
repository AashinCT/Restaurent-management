import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChefHat, Clock, AlertCircle, CheckCircle2, Bell } from 'lucide-react'
import { ordersAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const KDS_COLUMNS = [
  { key: 'Confirmed', label: 'New Orders', color: 'border-t-blue-500', badge: 'bg-blue-100 text-blue-700', icon: <Bell size={16} /> },
  { key: 'Preparing', label: 'Preparing', color: 'border-t-orange-500', badge: 'bg-orange-100 text-orange-700', icon: <ChefHat size={16} /> },
  { key: 'Cooking', label: 'Cooking', color: 'border-t-red-500', badge: 'bg-red-100 text-red-700', icon: '🔥' },
  { key: 'Packed', label: 'Ready to Pack', color: 'border-t-green-500', badge: 'bg-green-100 text-green-700', icon: <CheckCircle2 size={16} /> },
]
const STATUS_NEXT = { Confirmed: 'Preparing', Preparing: 'Cooking', Cooking: 'Packed', Packed: 'Out for Delivery' }

function getElapsed(createdAt) {
  const diff = Math.floor((Date.now() - new Date(createdAt)) / 60000)
  return diff < 60 ? `${diff}m` : `${Math.floor(diff / 60)}h ${diff % 60}m`
}

function OrderCard({ order, onAdvance }) {
  const elapsed = getElapsed(order.createdAt)
  const isUrgent = (Date.now() - new Date(order.createdAt)) / 60000 > 20
  const nextStatus = STATUS_NEXT[order.status]

  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={`bg-white dark:bg-gray-800 rounded-xl border-l-4 shadow-sm overflow-hidden ${isUrgent ? 'border-l-red-500' : 'border-l-secondary'}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-900 dark:text-white text-sm">#{order.orderNumber}</span>
          {isUrgent && <AlertCircle size={14} className="text-red-500" />}
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${isUrgent ? 'bg-red-100 text-red-600' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>
          <Clock size={10} /> {elapsed}
        </div>
      </div>
      <div className="px-4 py-3">
        <p className="text-xs text-gray-400 mb-2 font-medium">{order.deliveryType || 'Delivery'} · {order.customer?.name}</p>
        <div className="space-y-1.5 mb-3">
          {order.items?.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className="w-5 h-5 bg-primary/10 dark:bg-secondary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary dark:text-secondary">
                {item.quantity}
              </span>
              <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
            </div>
          ))}
        </div>
        {order.specialInstructions && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg px-3 py-2 text-xs text-yellow-700 dark:text-yellow-400 mb-3">
            📝 {order.specialInstructions}
          </div>
        )}
        {nextStatus && (
          <button onClick={() => onAdvance(order._id, nextStatus)}
            className="w-full bg-gradient-luxury text-white text-xs font-semibold py-2.5 rounded-lg hover:opacity-90 transition-opacity">
            Move to {nextStatus}
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default function KitchenDisplay() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    try {
      const { data } = await ordersAPI.getAll({})
      setOrders(data.orders || [])
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 30000) // refresh every 30s
    return () => clearInterval(interval)
  }, [])

  const handleAdvance = async (id, nextStatus) => {
    try {
      await ordersAPI.updateStatus(id, nextStatus)
      setOrders(o => o.map(ord => ord._id === id ? { ...ord, status: nextStatus } : ord))
      if (nextStatus === 'Out for Delivery') toast.success('Order sent for delivery!')
      else toast.success(`Order moved to ${nextStatus}`)
    } catch { toast.error('Update failed') }
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <ChefHat size={28} className="text-secondary" /> Kitchen Display
        </h1>
        <button onClick={fetchOrders} className="text-sm text-primary dark:text-secondary hover:underline font-medium">
          Refresh
        </button>
      </div>

      {/* KDS Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {KDS_COLUMNS.map(col => {
          const colOrders = orders.filter(o => o.status === col.key)
          return (
            <div key={col.key} className={`bg-gray-50 dark:bg-gray-900 rounded-2xl border-t-4 ${col.color} border-x border-b border-gray-200 dark:border-gray-700 min-h-96`}>
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${col.badge}`}>{col.icon}</span>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">{col.label}</span>
                </div>
                {colOrders.length > 0 && (
                  <span className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {colOrders.length}
                  </span>
                )}
              </div>
              <div className="p-3 space-y-3 min-h-80">
                <AnimatePresence mode="popLayout">
                  {colOrders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 text-gray-300 dark:text-gray-600">
                      <ChefHat size={32} className="mb-2" />
                      <p className="text-xs">No orders</p>
                    </div>
                  ) : colOrders.map(order => (
                    <OrderCard key={order._id} order={order} onAdvance={handleAdvance} />
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
