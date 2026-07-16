import { motion } from 'framer-motion'
import { Download, BarChart3 } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function ReportsPage() {
  const data = [
    { month: 'Jan', revenue: 12000, orders: 240 },
    { month: 'Feb', revenue: 15000, orders: 280 },
    { month: 'Mar', revenue: 18000, orders: 320 },
    { month: 'Apr', revenue: 16000, orders: 300 },
  ]

  const reports = [
    { title: 'Monthly Revenue Report', date: 'Jan 2024', size: '2.4 MB' },
    { title: 'Customer Analytics', date: 'Jan 2024', size: '1.8 MB' },
    { title: 'Inventory Report', date: 'Jan 2024', size: '0.9 MB' },
  ]

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold">Reports & Analytics</h1>
        <p className="text-gray-500 mt-2">Comprehensive business analytics</p>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-6 rounded-lg shadow-soft">
          <h3 className="font-playfair font-bold text-lg mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#6D071A" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-lg shadow-soft">
          <h3 className="font-playfair font-bold text-lg mb-4">Orders Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#FF7A00" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Downloadable Reports */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-6 rounded-lg shadow-soft">
        <h3 className="font-playfair font-bold text-lg mb-6">Downloadable Reports</h3>
        <div className="space-y-4">
          {reports.map((report, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-luxury rounded-lg flex items-center justify-center text-white">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <p className="font-semibold">{report.title}</p>
                  <p className="text-sm text-gray-500">{report.date} • {report.size}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors">
                <Download size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
