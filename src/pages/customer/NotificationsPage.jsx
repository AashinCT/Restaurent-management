import { motion } from 'framer-motion'
import { Bell, Trash2, X } from 'lucide-react'

export default function NotificationsPage() {
  const notifications = [
    { id: 1, type: 'order', title: 'Order Delivered', message: 'Your order #ORD001 has been delivered', time: '2 hours ago', icon: '📦' },
    { id: 2, type: 'promotion', title: 'Special Offer', message: 'Get 20% off on your next order', time: '5 hours ago', icon: '🎉' },
    { id: 3, type: 'reservation', title: 'Reservation Confirmed', message: 'Your table is reserved for Jan 20', time: '1 day ago', icon: '🎫' },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-12"
        >
          Notifications
        </motion.h1>

        <motion.div
          layout
          className="space-y-4"
        >
          {notifications.map((notif, idx) => (
            <motion.div
              key={notif.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-soft hover:shadow-luxury transition-all flex items-start justify-between group"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                  {notif.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{notif.title}</h3>
                  <p className="text-gray-600 mb-2">{notif.message}</p>
                  <p className="text-sm text-gray-400">{notif.time}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                <Trash2 size={18} className="text-gray-400" />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
