import { motion } from 'framer-motion' 
import { Calendar, Users, Clock, Check, X } from 'lucide-react'

export default function ReservationManagement() {
  const reservations = [
    { id: 1, name: 'John Doe', date: 'Jan 20', time: '7:00 PM', guests: 4, status: 'Confirmed' },
    { id: 2, name: 'Jane Smith', date: 'Jan 21', time: '8:00 PM', guests: 2, status: 'Pending' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Reservations</h1>
        <p className="text-gray-500 mt-2">Manage table reservations</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Today', value: '5', icon: Calendar },
          { label: 'This Week', value: '24', icon: Calendar },
          { label: 'Pending', value: '3', icon: Clock },
          { label: 'Confirmed', value: '21', icon: Check },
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
              <th className="px-6 py-4 text-left text-sm font-semibold">Guest Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Time</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Guests</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((res, idx) => (
              <motion.tr key={res.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="border-t hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold">{res.name}</td>
                <td className="px-6 py-4">{res.date}</td>
                <td className="px-6 py-4">{res.time}</td>
                <td className="px-6 py-4 flex items-center gap-1"><Users size={16} /> {res.guests}</td>
                <td className="px-6 py-4"><span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-semibold">{res.status}</span></td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="p-2 hover:bg-green-100 text-green-600 rounded"><Check size={18} /></button>
                  <button className="p-2 hover:bg-red-100 text-red-600 rounded"><X size={18} /></button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
