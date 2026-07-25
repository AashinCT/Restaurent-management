import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, CheckCircle2, ChefHat, Truck, MapPin, Phone, Clock, ArrowLeft } from 'lucide-react'
import { ordersAPI } from '../../utils/api'
import { useSocket } from '../../hooks/useSocket'

const ORDER_STEPS = [
  { key: 'Pending', label: 'Order Placed', icon: <Package size={20} />, desc: 'We received your order' },
  { key: 'Confirmed', label: 'Confirmed', icon: <CheckCircle2 size={20} />, desc: 'Restaurant confirmed your order' },
  { key: 'Preparing', label: 'Preparing', icon: <ChefHat size={20} />, desc: 'Chef is preparing your food' },
  { key: 'Cooking', label: 'Cooking', icon: '🔥', desc: 'Your food is being cooked' },
  { key: 'Packed', label: 'Packed', icon: '📦', desc: 'Order is packed and ready' },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: <Truck size={20} />, desc: 'Delivery partner is on the way' },
  { key: 'Delivered', label: 'Delivered', icon: '🎉', desc: 'Enjoy your meal!' },
]

export default function OrderTrackingPage() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const socket = useSocket()

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await ordersAPI.getOne(orderId)
        setOrder(data.data.order)
      } catch { }
      finally { setLoading(false) }
    }
    fetchOrder()

    // Join the order-specific socket room for live updates
    socket.emit('join-order', orderId)
    socket.on('order-status-updated', (data) => {
      if (data.orderId === orderId) {
        setOrder(prev => prev ? { ...prev, status: data.status } : prev)
      }
    })

    // Fallback polling every 30s
    const interval = setInterval(fetchOrder, 30000)
    return () => {
      clearInterval(interval)
      socket.off('order-status-updated')
    }
  }, [orderId, socket])

  if (loading) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-secondary border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!order) return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center gap-4">
      <div className="text-6xl">📦</div>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">Order not found</h2>
      <Link to="/orders" className="text-primary dark:text-secondary hover:underline flex items-center gap-1">
        <ArrowLeft size={16} /> My Orders
      </Link>
    </div>
  )

  const currentStepIdx = ORDER_STEPS.findIndex(s => s.key === order.status)

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link to="/orders" className="flex items-center gap-2 text-gray-500 hover:text-primary dark:hover:text-secondary mb-6 transition-colors">
          <ArrowLeft size={18} /> My Orders
        </Link>

        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-2">Order Tracking</h1>
              <p className="text-gray-500 dark:text-gray-400">Order #{order.orderNumber}</p>
              <p className="text-xs text-gray-400 mt-1">{new Date(order.createdAt).toLocaleString('en-IN')}</p>
            </div>
            <div className="text-right">
              <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold ${
                order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
              }`}>
                <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                {order.status}
              </span>
              <p className="text-primary dark:text-secondary font-bold text-xl mt-2">₹{order.total?.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Tracking Steps */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 mb-6">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Live Tracking</h2>
          <div className="relative">
            {/* Progress line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gray-200 dark:bg-gray-700" />
            <div className="absolute left-6 top-6 w-0.5 bg-gradient-luxury transition-all duration-1000"
              style={{ height: `${Math.max(0, (currentStepIdx / (ORDER_STEPS.length - 1)) * 100)}%` }} />

            <div className="space-y-6">
              {ORDER_STEPS.map((step, i) => {
                const done = i < currentStepIdx
                const active = i === currentStepIdx
                const pending = i > currentStepIdx
                return (
                  <motion.div key={step.key}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-5 relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10 border-2 transition-all ${
                      done ? 'bg-green-500 border-green-500 text-white' :
                      active ? 'bg-gradient-luxury border-primary text-white shadow-lg' :
                      'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-400'
                    }`}>
                      {typeof step.icon === 'string' ? <span className="text-lg">{step.icon}</span> : step.icon}
                    </div>
                    <div className={`flex-1 pb-6 ${pending ? 'opacity-40' : ''}`}>
                      <p className={`font-semibold ${done || active ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>{step.label}</p>
                      <p className="text-gray-400 text-sm mt-0.5">{step.desc}</p>
                      {active && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                          className="mt-2 inline-flex items-center gap-1.5 text-xs bg-primary/10 text-primary dark:text-secondary px-3 py-1 rounded-full font-medium">
                          <span className="w-1.5 h-1.5 bg-primary dark:bg-secondary rounded-full animate-pulse" />
                          In Progress
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Order Items */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Items Ordered</h3>
            <div className="space-y-3">
              {order.items?.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary dark:text-secondary">{item.quantity}</span>
                    <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex justify-between font-bold text-gray-900 dark:text-white">
                <span>Total</span>
                <span className="text-primary dark:text-secondary">₹{order.total?.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Delivery Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Deliver to</p>
                  <p className="text-gray-800 dark:text-gray-200 font-medium">{order.customer?.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-secondary shrink-0" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Contact</p>
                  <p className="text-gray-800 dark:text-gray-200 font-medium">{order.customer?.phone}</p>
                </div>
              </div>
              {order.estimatedDeliveryTime && (
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-secondary shrink-0" />
                  <div>
                    <p className="text-gray-500 dark:text-gray-400">Estimated Arrival</p>
                    <p className="text-gray-800 dark:text-gray-200 font-medium">
                      {new Date(order.estimatedDeliveryTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Package size={16} className="text-secondary shrink-0" />
                <div>
                  <p className="text-gray-500 dark:text-gray-400">Payment</p>
                  <p className="text-gray-800 dark:text-gray-200 font-medium">{order.paymentMethod}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
