import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function CustomerManagement() {
  const customers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1234567890', orders: 12, spent: '$580' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1234567891', orders: 8, spent: '$420' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Customer Management</h1>
        <p className="text-gray-500 mt-2">Manage and view customer details</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Customers', value: '1,245' },
          { label: 'New This Month', value: '124' },
          { label: 'Loyalty Members', value: '856' },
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
              <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Email</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Phone</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Total Orders</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Total Spent</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((cust, idx) => (
              <motion.tr key={cust.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{cust.name}</td>
                <td className="px-6 py-4 flex items-center gap-2"><Mail size={16} /> {cust.email}</td>
                <td className="px-6 py-4 flex items-center gap-2"><Phone size={16} /> {cust.phone}</td>
                <td className="px-6 py-4 font-semibold">{cust.orders}</td>
                <td className="px-6 py-4 font-bold text-primary">{cust.spent}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
