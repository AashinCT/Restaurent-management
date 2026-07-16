import { motion } from 'framer-motion'
import { Eye, Download } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function OrderHistoryPage() {
  const orders = [
    { id: 'ORD001', date: 'Jan 15, 2024', total: '$95.60', status: 'Delivered', items: 3 },
    { id: 'ORD002', date: 'Jan 14, 2024', total: '$62.40', status: 'Delivered', items: 2 },
    { id: 'ORD003', date: 'Jan 13, 2024', total: '$125.80', status: 'Delivered', items: 5 },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-12"
        >
          Order History
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-lg shadow-luxury overflow-hidden"
        >
          {/* Table Header */}
          <div className="grid grid-cols-6 gap-4 p-6 bg-gray-50 font-semibold border-b-2">
            <div>Order ID</div>
            <div>Date</div>
            <div>Items</div>
            <div>Total</div>
            <div>Status</div>
            <div>Actions</div>
          </div>

          {/* Table Rows */}
          {orders.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="grid grid-cols-6 gap-4 p-6 border-b hover:bg-gray-50 transition-colors items-center"
            >
              <div className="font-semibold text-primary">{order.id}</div>
              <div className="text-gray-600">{order.date}</div>
              <div className="text-gray-600">{order.items} items</div>
              <div className="font-semibold">{order.total}</div>
              <div>
                <span className="px-3 py-1 bg-success/10 text-success rounded-full text-sm font-semibold">
                  {order.status}
                </span>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/order-tracking/${order.id}`}
                  className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                >
                  <Eye size={18} />
                </Link>
                <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  <Download size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
