import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

export default function MenuManagement() {
  const [foods, setFoods] = useState([
    { id: 1, name: 'Premium Steak', category: 'Main Course', price: 45, available: true },
    { id: 2, name: 'Fresh Salmon', category: 'Main Course', price: 42, available: true },
    { id: 3, name: 'Caesar Salad', category: 'Appetizers', price: 15, available: false },
  ])

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-4xl font-playfair font-bold">Menu Management</h1>
          <p className="text-gray-500 mt-2">Manage your restaurant's menu items</p>
        </div>
        <button className="bg-gradient-luxury text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:shadow-luxury transition-all">
          <Plus size={20} />
          Add Food Item
        </button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-lg shadow-soft overflow-hidden"
      >
        <table className="w-full">
          <thead className="bg-gray-50 border-b-2">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Dish Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Price</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((food, idx) => (
              <motion.tr
                key={food.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border-t hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-semibold">{food.name}</td>
                <td className="px-6 py-4 text-gray-600">{food.category}</td>
                <td className="px-6 py-4 font-semibold text-primary">${food.price}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    food.available
                      ? 'bg-success/10 text-success'
                      : 'bg-warning/10 text-warning'
                  }`}>
                    {food.available ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600">
                    <Edit2 size={18} />
                  </button>
                  <button className="p-2 hover:bg-yellow-100 rounded-lg transition-colors text-yellow-600">
                    {food.available ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                  <button className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600">
                    <Trash2 size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
