import { motion } from 'framer-motion'
import { Truck, MapPin, Clock } from 'lucide-react'

export default function DeliveryDashboard() {
  const deliveries = [
    { id: 1, order: 'ORD001', driver: 'John Driver', status: 'In Transit', eta: '12 mins', location: '📍' },
    { id: 2, order: 'ORD002', driver: 'Jane Courier', status: 'Picking Up', eta: '5 mins', location: '📍' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Delivery Dashboard</h1>
        <p className="text-gray-500 mt-2">Track real-time deliveries</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Active Deliveries', value: '5', icon: Truck },
          { label: 'Completed Today', value: '24', icon: Clock },
          { label: 'Avg Delivery Time', value: '28 mins', icon: Clock },
        ].map((stat, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-white p-4 rounded-lg shadow-soft">
            <p className="text-gray-600 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-soft overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b-2">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Order ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Driver</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">ETA</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Location</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((del, idx) => (
              <motion.tr key={del.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-primary">{del.order}</td>
                <td className="px-6 py-4">{del.driver}</td>
                <td className="px-6 py-4"><span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold">{del.status}</span></td>
                <td className="px-6 py-4 font-semibold">{del.eta}</td>
                <td className="px-6 py-4 text-2xl">{del.location}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
