import { motion } from 'framer-motion'
import { Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function KitchenDisplay() {
  const orders = [
    { id: 'ORD001', items: ['Steak', 'Salmon'], status: 'Cooking', time: '8 mins', priority: 'High' },
    { id: 'ORD002', items: ['Salad', 'Soup'], status: 'Preparing', time: '3 mins', priority: 'Normal' },
    { id: 'ORD003', items: ['Pasta'], status: 'Ready', time: '0 mins', priority: 'Normal' },
  ]

  const getStatusColor = (status) => {
    switch(status) {
      case 'Cooking': return 'bg-yellow-100 text-yellow-700'
      case 'Preparing': return 'bg-blue-100 text-blue-700'
      case 'Ready': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Kitchen Display System</h1>
        <p className="text-gray-500 mt-2">Real-time order tracking for kitchen staff</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Orders Queue', value: orders.length, color: 'from-primary to-accent' },
          { label: 'Cooking Now', value: '5', color: 'from-yellow-500 to-orange-500' },
          { label: 'Ready for Pickup', value: '2', color: 'from-green-500 to-emerald-500' },
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className={`bg-gradient-to-r ${stat.color} text-white p-6 rounded-lg shadow-soft`}>
            <p className="opacity-90 text-sm">{stat.label}</p>
            <p className="text-4xl font-bold mt-2">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order, idx) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`${getStatusColor(order.status)} p-6 rounded-lg shadow-soft border-2 border-current/20`}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold">{order.id}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.priority === 'High' ? 'bg-red-200 text-red-700' : 'bg-gray-200 text-gray-700'}`}>
                {order.priority}
              </span>
            </div>
            <div className="mb-4">
              {order.items.map((item, i) => (
                <p key={i} className="text-sm font-semibold mb-1">• {item}</p>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span className="font-bold text-lg">{order.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
