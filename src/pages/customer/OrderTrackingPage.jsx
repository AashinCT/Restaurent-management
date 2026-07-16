import { motion } from 'framer-motion'
import { CheckCircle, Clock, Truck, MapPin } from 'lucide-react'

export default function OrderTrackingPage() {
  const statuses = [
    { status: 'Order Confirmed', time: '10:30 AM', icon: CheckCircle, completed: true },
    { status: 'Preparing', time: '10:35 AM', icon: Clock, completed: true },
    { status: 'On the way', time: '11:00 AM', icon: Truck, completed: false },
    { status: 'Delivered', time: 'Soon', icon: MapPin, completed: false },
  ]

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-playfair font-bold mb-12"
        >
          Track Your Order
        </motion.h1>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white p-8 rounded-2xl shadow-luxury mb-8"
        >
          <div className="space-y-8">
            {statuses.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    item.completed
                      ? 'bg-gradient-luxury text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}>
                    <item.icon size={24} />
                  </div>
                  {idx < statuses.length - 1 && (
                    <div className={`w-1 h-12 my-2 ${item.completed ? 'bg-primary' : 'bg-gray-200'}`}></div>
                  )}
                </div>
                <div>
                  <p className="font-playfair font-bold text-lg">{item.status}</p>
                  <p className="text-sm text-gray-600">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Driver Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl shadow-luxury"
        >
          <h2 className="text-2xl font-playfair font-bold mb-6">Your Delivery Driver</h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center text-white text-2xl font-bold">
                JD
              </div>
              <div>
                <p className="font-semibold text-lg">John Driver</p>
                <p className="text-sm text-gray-600">⭐ 4.9 (256 reviews)</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Arriving in</p>
              <p className="text-2xl font-bold text-primary">12 mins</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
