import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, ChevronDown, ChevronUp, RotateCcw, X, MapPin, Clock } from 'lucide-react'
import { ordersAPI } from '../../utils/api'
import { useCart } from '../../context/CartContext'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Confirmed: 'bg-blue-100 text-blue-700',
  Preparing: 'bg-orange-100 text-orange-700',
  Cooking: 'bg-orange-100 text-orange-700',
  Packed: 'bg-purple-100 text-purple-700',
  'Out for Delivery': 'bg-indigo-100 text-indigo-700',
  Delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Cancelled: 'bg-red-100 text-red-700',
}

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)
  const [cancelling, setCancelling] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    ordersAPI.getMyOrders().then(r => setOrders(r.data.data.orders || [])).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const handleCancel = async (orderId) => {
    if (!confirm('Cancel this order?')) return
    setCancelling(orderId)
    try {
      await ordersAPI.cancel(orderId)
      setOrders(o => o.map(ord => ord._id === orderId ? { ...ord, status: 'Cancelled' } : ord))
      toast.success('Order cancelled')
    } catch (err) { toast.error(err.response?.data?.error || 'Cannot cancel this order') }
    finally { setCancelling(null) }
  }

  const handleReorder = (order) => {
    order.items?.forEach(item => {
      if (item.foodId) addToCart({ ...item.foodId, quantity: item.quantity })
    })
    toast.success('Items added to cart!')
  }

  if (loading) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">My Orders</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-24">
            <Package size={60} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No orders yet</h3>
            <p className="text-gray-400 mb-6">Your order history will appear here</p>
            <Link to="/menu" className="bg-gradient-luxury text-white font-semibold px-8 py-3 rounded-xl hover:opacity-90">
              Start Ordering
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <motion.div key={order._id}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-soft">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-4 p-5">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white">#{order.orderNumber}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock size={11} />
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-xs text-gray-400">{order.deliveryType}</span>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-full font-semibold ${STATUS_COLORS[order.status] || 'bg-gray-100 text-gray-700'}`}>
                    {order.status}
                  </span>
                  <div className="text-right">
                    <p className="font-bold text-primary dark:text-secondary">₹{order.total?.toFixed(2)}</p>
                    <p className="text-xs text-gray-400">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {['Pending', 'Confirmed'].includes(order.status) && (
                      <button onClick={() => handleCancel(order._id)} disabled={cancelling === order._id}
                        className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        {cancelling === order._id ? <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin" /> : <X size={16} />}
                      </button>
                    )}
                    {order.status === 'Delivered' && (
                      <button onClick={() => handleReorder(order)}
                        className="flex items-center gap-1 text-xs bg-primary/10 text-primary dark:text-secondary px-3 py-1.5 rounded-lg hover:bg-primary/20 transition-colors font-medium">
                        <RotateCcw size={12} /> Reorder
                      </button>
                    )}
                    <Link to={`/order-tracking/${order._id}`}
                      className="text-xs text-primary dark:text-secondary hover:underline font-medium px-2">
                      Track
                    </Link>
                    <button onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      {expanded === order._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {/* Expandable Details */}
                <AnimatePresence>
                  {expanded === order._id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-gray-100 dark:border-gray-700">
                      <div className="p-5 space-y-4">
                        {/* Items */}
                        <div>
                          <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wider">Items</p>
                          <div className="space-y-2">
                            {order.items?.map((item, i) => (
                              <div key={i} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                  <span className="w-5 h-5 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-400">{item.quantity}</span>
                                  <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                                </div>
                                <span className="font-medium text-gray-900 dark:text-white">₹{item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        {/* Address */}
                        <div className="flex items-start gap-2 text-sm text-gray-500">
                          <MapPin size={14} className="text-secondary shrink-0 mt-0.5" />
                          <span>{order.customer?.address}</span>
                        </div>
                        {/* Price Breakdown */}
                        <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4 text-sm space-y-1.5">
                          <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{order.subtotal?.toFixed(2)}</span></div>
                          <div className="flex justify-between text-gray-500"><span>Tax</span><span>₹{order.tax?.toFixed(2)}</span></div>
                          <div className="flex justify-between text-gray-500"><span>Delivery</span><span>₹{order.deliveryCharge?.toFixed(2)}</span></div>
                          <div className="flex justify-between font-bold text-gray-900 dark:text-white border-t border-gray-200 dark:border-gray-600 pt-1.5">
                            <span>Total</span><span className="text-primary dark:text-secondary">₹{order.total?.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
