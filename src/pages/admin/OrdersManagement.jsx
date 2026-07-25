import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, ChevronDown, Eye, X } from 'lucide-react'
import { ordersAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const STATUSES = ['All', 'Pending', 'Confirmed', 'Preparing', 'Cooking', 'Packed', 'Out for Delivery', 'Delivered', 'Cancelled']
const STATUS_NEXT = { Pending: 'Confirmed', Confirmed: 'Preparing', Preparing: 'Cooking', Cooking: 'Packed', Packed: 'Out for Delivery', 'Out for Delivery': 'Delivered' }
const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-700', Confirmed: 'bg-blue-100 text-blue-700',
  Preparing: 'bg-orange-100 text-orange-700', Cooking: 'bg-amber-100 text-amber-700',
  Packed: 'bg-purple-100 text-purple-700', 'Out for Delivery': 'bg-indigo-100 text-indigo-700',
  Delivered: 'bg-green-100 text-green-700', Cancelled: 'bg-red-100 text-red-700',
}

function OrderDetail({ order, onClose, onStatusUpdate }) {
  const [updating, setUpdating] = useState(false)
  const handleAdvance = async () => {
    const next = STATUS_NEXT[order.status]
    if (!next) return
    setUpdating(true)
    await onStatusUpdate(order._id, next)
    setUpdating(false)
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Order #{order.orderNumber}</h2>
          <button onClick={onClose}><X size={18} className="text-gray-400 hover:text-gray-600" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${STATUS_COLORS[order.status]}`}>{order.status}</span>
            <span className="text-primary dark:text-secondary font-bold text-lg">₹{order.total?.toFixed(2)}</span>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4 space-y-2">
            <p className="text-sm font-medium text-gray-900 dark:text-white">{order.customer?.name}</p>
            <p className="text-xs text-gray-500">{order.customer?.email} · {order.customer?.phone}</p>
            <p className="text-xs text-gray-500">{order.customer?.address}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium mb-2">Items</p>
            <div className="space-y-2">
              {order.items?.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">{item.quantity}x {item.name}</span>
                  <span className="font-medium text-gray-900 dark:text-white">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
          </div>
          {STATUS_NEXT[order.status] && (
            <button onClick={handleAdvance} disabled={updating}
              className="w-full flex items-center justify-center gap-2 bg-gradient-luxury text-white py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-60">
              {updating ? 'Updating...' : `Advance to "${STATUS_NEXT[order.status]}"`}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default function OrdersManagement() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeStatus, setActiveStatus] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)

  useEffect(() => { fetchOrders() }, [])

  const fetchOrders = async () => {
    setLoading(true)
    try { const { data } = await ordersAPI.getAll({}); setOrders(data.data.orders || []) }
    catch { } finally { setLoading(false) }
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      await ordersAPI.updateStatus(id, status)
      setOrders(o => o.map(ord => ord._id === id ? { ...ord, status } : ord))
      if (selectedOrder?._id === id) setSelectedOrder(o => ({ ...o, status }))
      toast.success(`Status updated to "${status}"`)
    } catch { toast.error('Failed to update status') }
  }

  const filtered = orders.filter(o => {
    const matchStatus = activeStatus === 'All' || o.status === activeStatus
    const matchSearch = !search || o.orderNumber?.toLowerCase().includes(search.toLowerCase()) || o.customer?.name?.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const stats = STATUSES.slice(1).reduce((acc, s) => ({ ...acc, [s]: orders.filter(o => o.status === s).length }), {})

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Orders</h1>
          <p className="text-gray-500 text-sm mt-1">{orders.length} total orders</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-2 rounded-xl text-sm font-medium">
            Active: {(stats.Confirmed||0) + (stats.Preparing||0) + (stats.Cooking||0) + (stats.Packed||0)}
          </div>
          <button onClick={fetchOrders} className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">
            Refresh
          </button>
        </div>
      </div>

      {/* Status tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {STATUSES.map(s => (
          <button key={s} onClick={() => setActiveStatus(s)}
            className={`shrink-0 px-4 py-2 rounded-lg text-xs font-medium transition-all ${activeStatus === s ? 'bg-gradient-luxury text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
            {s} {s !== 'All' && stats[s] > 0 && <span className="ml-1 bg-red-400 text-white rounded-full w-4 h-4 inline-flex items-center justify-center text-xs">{stats[s]}</span>}
          </button>
        ))}
      </div>

      <div className="relative w-full sm:w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(8)].map((_, i) => <div key={i} className="h-14 shimmer rounded-lg" />)}</div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No orders found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                  {['Order #', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Time', 'Action'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filtered.map(order => (
                  <tr key={order._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white text-sm">#{order.orderNumber}</td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-gray-900 dark:text-white">{order.customer?.name}</p>
                      <p className="text-xs text-gray-400">{order.customer?.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{order.items?.length} items</td>
                    <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white text-sm">₹{order.total?.toFixed(0)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.paymentStatus === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-600'}`}>
                          {order.status}
                        </span>
                        {STATUS_NEXT[order.status] && (
                          <button onClick={() => handleStatusUpdate(order._id, STATUS_NEXT[order.status])}
                            className="text-xs text-primary dark:text-secondary hover:underline font-medium">
                            →{STATUS_NEXT[order.status].split(' ')[0]}
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => setSelectedOrder(order)}
                        className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                        <Eye size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && (
        <OrderDetail order={selectedOrder} onClose={() => setSelectedOrder(null)} onStatusUpdate={handleStatusUpdate} />
      )}
    </div>
  )
}
