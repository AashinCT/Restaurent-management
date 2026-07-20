import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Truck, MapPin, Phone, Clock, UserCheck, Package } from 'lucide-react'
import { ordersAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const MOCK_PARTNERS = [
  { id: '1', name: 'Arjun Singh', phone: '9876543210', status: 'active', currentOrders: 2, totalDeliveries: 145, rating: 4.8, zone: 'North Mumbai' },
  { id: '2', name: 'Vijay Kumar', phone: '9123456780', status: 'active', currentOrders: 1, totalDeliveries: 98, rating: 4.6, zone: 'South Mumbai' },
  { id: '3', name: 'Ravi Patel', phone: '9988776644', status: 'offline', currentOrders: 0, totalDeliveries: 212, rating: 4.9, zone: 'West Mumbai' },
]

export default function DeliveryDashboard() {
  const [partners] = useState(MOCK_PARTNERS)
  const [activeOrders, setActiveOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ordersAPI.getAll({ status: 'Out for Delivery' })
      .then(r => setActiveOrders(r.data.orders?.filter(o => o.status === 'Out for Delivery') || []))
      .catch(() => {}).finally(() => setLoading(false))
  }, [])

  const activePartners = partners.filter(p => p.status === 'active')
  const totalOnRoute = partners.reduce((s, p) => s + p.currentOrders, 0)

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Delivery Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Active Partners', activePartners.length, <UserCheck size={18} />, 'bg-green-50 dark:bg-green-900/20 text-green-500'],
          ['Out for Delivery', activeOrders.length || totalOnRoute, <Truck size={18} />, 'bg-blue-50 dark:bg-blue-900/20 text-blue-500'],
          ['Total Partners', partners.length, <Package size={18} />, 'bg-purple-50 dark:bg-purple-900/20 text-purple-500'],
          ['Avg Rating', (partners.reduce((s, p) => s + p.rating, 0) / partners.length).toFixed(1), '⭐', 'bg-amber-50 dark:bg-amber-900/20 text-amber-500'],
        ].map(([label, val, icon, cls]) => (
          <div key={label} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${cls}`}>{icon}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{val}</div>
            <div className="text-xs text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Delivery Partners */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">Delivery Partners</h2>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {partners.map(partner => (
              <motion.div key={partner.id} whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
                className="flex items-center gap-4 p-4 transition-colors">
                <div className="relative">
                  <div className="w-11 h-11 bg-gradient-luxury rounded-full flex items-center justify-center text-white font-bold">
                    {partner.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-gray-800 ${partner.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 dark:text-white text-sm">{partner.name}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-gray-400 flex items-center gap-1"><MapPin size={10} />{partner.zone}</span>
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Phone size={10} />{partner.phone}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-semibold text-secondary">⭐ {partner.rating}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{partner.currentOrders} active</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Active Deliveries */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="p-5 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">Orders Out for Delivery</h2>
          </div>
          {loading ? (
            <div className="p-4 space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="h-16 shimmer rounded-xl" />)}</div>
          ) : activeOrders.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Truck size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No active deliveries</p>
            </div>
          ) : activeOrders.map(order => (
            <div key={order._id} className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700 last:border-0">
              <div>
                <p className="font-medium text-sm text-gray-900 dark:text-white">#{order.orderNumber}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                  <MapPin size={10} /> {order.customer?.address?.split(',')[0]}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary dark:text-secondary text-sm">₹{order.total?.toFixed(0)}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1 justify-end mt-0.5">
                  <Clock size={10} />
                  {order.estimatedDeliveryTime ? new Date(order.estimatedDeliveryTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : 'ETA N/A'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
