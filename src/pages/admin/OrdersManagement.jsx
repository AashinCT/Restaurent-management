import { motion } from 'framer-motion'
import { Eye, FileText, Trash2 } from 'lucide-react'

export default function OrdersManagement() {
  const orders = [
    { id: 'ORD001', customer: 'John Doe', total: '$95.60', status: 'Delivered', date: 'Jan 15' },
    { id: 'ORD002', customer: 'Jane Smith', total: '$62.40', status: 'In Transit', date: 'Jan 14' },
    { id: 'ORD003', customer: 'Mike Johnson', total: '$125.80', status: 'Preparing', date: 'Jan 14' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Orders Management</h1>
        <p className="text-gray-500 mt-2">Manage and track all restaurant orders</p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-soft overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b-2">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Order ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Customer</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Total</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, idx) => (
              <motion.tr key={order.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-primary">{order.id}</td>
                <td className="px-6 py-4">{order.customer}</td>
                <td className="px-6 py-4 font-semibold">{order.total}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-semibold">{order.status}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">{order.date}</td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="p-2 hover:bg-blue-100 rounded-lg text-blue-600"><Eye size={18} /></button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg"><FileText size={18} /></button>
                  <button className="p-2 hover:bg-red-100 rounded-lg text-red-600"><Trash2 size={18} /></button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
