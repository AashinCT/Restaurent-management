import { motion } from 'framer-motion'
import { BarChart3, ShoppingCart, Users, Calendar, Package, TrendingUp } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Revenue', value: '$24,580', icon: TrendingUp, trend: '+12.5%', color: 'from-primary to-accent' },
    { label: 'Total Orders', value: '1,234', icon: ShoppingCart, trend: '+8.2%', color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Customers', value: '5,678', icon: Users, trend: '+5.3%', color: 'from-green-500 to-emerald-500' },
    { label: 'Reservations', value: '234', icon: Calendar, trend: '+2.1%', color: 'from-orange-500 to-yellow-500' },
  ]

  const chartData = [
    { name: 'Mon', sales: 4000, orders: 24 },
    { name: 'Tue', sales: 3000, orders: 13 },
    { name: 'Wed', sales: 2000, orders: 9 },
    { name: 'Thu', sales: 2780, orders: 39 },
    { name: 'Fri', sales: 1890, orders: 23 },
    { name: 'Sat', sales: 2390, orders: 22 },
    { name: 'Sun', sales: 3490, orders: 35 },
  ]

  const pieData = [
    { name: 'Dine-In', value: 400 },
    { name: 'Delivery', value: 300 },
    { name: 'Takeout', value: 300 },
  ]

  const COLORS = ['#6D071A', '#D4AF37', '#FF7A00']

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-playfair font-bold">Dashboard Overview</h1>
        <p className="text-gray-500 mt-2">Welcome back! Here's your restaurant performance.</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-lg shadow-soft hover:shadow-luxury transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon size={24} />
              </div>
            </div>
            <p className="text-sm text-green-600 font-semibold">{stat.trend} from last month</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 bg-white p-6 rounded-lg shadow-soft"
        >
          <h3 className="font-playfair font-bold text-lg mb-4">Weekly Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#6D071A" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Order Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-6 rounded-lg shadow-soft"
        >
          <h3 className="font-playfair font-bold text-lg mb-4">Order Type Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" labelLine={false} label outerRadius={80} fill="#8884d8" dataKey="value">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-6 rounded-lg shadow-soft"
      >
        <h3 className="font-playfair font-bold text-lg mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold">Order ID</th>
                <th className="px-4 py-2 text-left text-sm font-semibold">Customer</th>
                <th className="px-4 py-2 text-left text-sm font-semibold">Total</th>
                <th className="px-4 py-2 text-left text-sm font-semibold">Status</th>
                <th className="px-4 py-2 text-left text-sm font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map(i => (
                <tr key={i} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-semibold text-primary">ORD{String(i).padStart(3, '0')}</td>
                  <td className="px-4 py-3 text-sm">Customer {i}</td>
                  <td className="px-4 py-3 text-sm font-semibold">${(45 + i * 5).toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-semibold">
                      Completed
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{i * 10} mins ago</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
