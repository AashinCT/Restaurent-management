import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2 } from 'lucide-react'

export default function OffersManagement() {
  const offers = [
    { id: 1, title: '20% Off on Orders', discount: '20%', code: 'SAVE20', active: true },
    { id: 2, title: 'Buy One Get One', discount: 'BOGO', code: 'BOGO50', active: true },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-playfair font-bold">Offers & Coupons</h1>
          <p className="text-gray-500 mt-2">Manage promotional offers</p>
        </div>
        <button className="bg-gradient-luxury text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2">
          <Plus size={20} />
          Create Offer
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-lg shadow-soft overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b-2">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">Offer Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Discount</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Code</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {offers.map((offer, idx) => (
              <motion.tr key={offer.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{offer.title}</td>
                <td className="px-6 py-4 text-primary font-bold">{offer.discount}</td>
                <td className="px-6 py-4 font-mono bg-gray-50 px-3 py-1 rounded">{offer.code}</td>
                <td className="px-6 py-4"><span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-semibold">Active</span></td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="p-2 hover:bg-blue-100 text-blue-600 rounded"><Edit2 size={18} /></button>
                  <button className="p-2 hover:bg-red-100 text-red-600 rounded"><Trash2 size={18} /></button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
