import { motion } from 'framer-motion'
import { AlertTriangle, Plus } from 'lucide-react'

export default function InventoryManagement() {
  const inventory = [
    { id: 1, name: 'Prime Beef', stock: 150, unit: 'kg', status: 'Good' },
    { id: 2, name: 'Fresh Fish', stock: 45, unit: 'kg', status: 'Low' },
    { id: 3, name: 'Vegetables', stock: 200, unit: 'kg', status: 'Good' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-playfair font-bold">Inventory Management</h1>
          <p className="text-gray-500 mt-2">Track ingredient stock levels</p>
        </div>
        <button className="bg-gradient-luxury text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2">
          <Plus size={20} />
          Add Item
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Total Items', value: '24' },
          { label: 'Low Stock', value: '3' },
          { label: 'Out of Stock', value: '0' },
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
              <th className="px-6 py-4 text-left text-sm font-semibold">Item Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Current Stock</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Unit</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, idx) => (
              <motion.tr key={item.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{item.name}</td>
                <td className="px-6 py-4 font-bold">{item.stock}</td>
                <td className="px-6 py-4">{item.unit}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${
                    item.status === 'Good' 
                      ? 'bg-success/10 text-success'
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {item.status === 'Low' && <AlertTriangle size={14} />}
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4"><button className="text-primary font-semibold hover:text-primary/80">Edit</button></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
