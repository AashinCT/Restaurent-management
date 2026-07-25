import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, ShoppingCart, Users, Calendar, Package, Utensils } from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import { ordersAPI, reservationsAPI } from '../../utils/api'
import { Link } from 'react-router-dom'

const COLORS = ['#6D071A', '#D4AF37', '#FF7A00', '#00C853']

const WEEK_DATA = [
  { day: 'Mon', revenue: 12400, orders: 34 }, { day: 'Tue', revenue: 9800, orders: 28 },
  { day: 'Wed', revenue: 15200, orders: 41 }, { day: 'Thu', revenue: 11000, orders: 30 },
  { day: 'Fri', revenue: 18500, orders: 52 }, { day: 'Sat', revenue: 22000, orders: 64 },
  { day: 'Sun', revenue: 19800, orders: 58 },
]

function StatCard({ label, value, icon, trend, color, loading }) {
  return (
    <motion.div whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 shadow-soft">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{label}</p>
          {loading ? (
            <div className="h-8 w-24 shimmer rounded mt-2" />
          ) : (
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          )}
        </div>
        <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center text-white shadow-md`}>
          {icon}
        </div>
      </div>
      {trend && <p className="text-green-500 text-sm font-medium">{trend} this month</p>}
    </motion.div>
  )
}

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null)
  const [recentOrders, setRecentOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      ordersAPI.getAnalytics(),
      ordersAPI.getAll({ limit: 5 }),
    ]).then(([aRes, oRes]) => {
      setAnalytics(aRes.data.data.analytics)
      setRecentOrders(aRes.data.data.orders?.slice(0, 5) || [])
      setRecentOrders(oRes.data.data.orders?.slice(0, 5) || [])
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const pieData = [
    { name: 'Dine-In', value: 40 }, { name: 'Delivery', value: 35 }, { name: 'Takeout', value: 25 }
  ]

  const stats = [
    { label: "Today's Revenue", value: analytics ? `₹${(analytics.recentRevenue / 30).toFixed(0)}` : '₹0', icon: <TrendingUp size={22} />, color: 'from-primary to-accent', trend: '+12.5%' },
    { label: 'Total Orders', value: analytics?.totalOrders || 0, icon: <ShoppingCart size={22} />, color: 'from-blue-500 to-cyan-500', trend: '+8.2%' },
    { label: 'Total Revenue', value: analytics ? `₹${(analytics.totalRevenue / 1000).toFixed(1)}K` : '₹0', icon: <Package size={22} />, color: 'from-green-500 to-emerald-500', trend: '+5.3%' },
    { label: 'Avg Order Value', value: analytics ? `₹${analytics.averageOrderValue?.toFixed(0) || 0}` : '₹0', icon: <Utensils size={22} />, color: 'from-secondary to-amber-500' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Restaurant performance at a glance</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
            <StatCard {...s} loading={loading} />
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Weekly Revenue</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={WEEK_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6D071A" />
                  <stop offset="100%" stopColor="#FF7A00" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Order Types</h2>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={10} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Line Chart + Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Orders This Week</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={WEEK_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="orders" stroke="#D4AF37" strokeWidth={3} dot={{ fill: '#D4AF37', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Orders */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-semibold text-gray-900 dark:text-white">Recent Orders</h2>
            <Link to="/admin/orders" className="text-primary dark:text-secondary text-sm hover:underline">View All</Link>
          </div>
          {loading ? (
            <div className="p-5 space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="h-10 shimmer rounded-lg" />)}
            </div>
          ) : recentOrders.length === 0 ? (
            <p className="text-center text-gray-400 py-8 text-sm">No orders yet</p>
          ) : (
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {recentOrders.map(order => (
                <div key={order._id} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">#{order.orderNumber}</p>
                    <p className="text-xs text-gray-400">{order.customer?.name}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>{order.status}</span>
                  <span className="font-semibold text-gray-900 dark:text-white text-sm">₹{order.total?.toFixed(0)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {[
          { label: 'Add Food', href: '/admin/menu', icon: '🍽️' },
          { label: 'Orders', href: '/admin/orders', icon: '📦' },
          { label: 'Reservations', href: '/admin/reservations', icon: '📅' },
          { label: 'Kitchen', href: '/admin/kitchen', icon: '👨‍🍳' },
          { label: 'Reports', href: '/admin/reports', icon: '📊' },
          { label: 'Offers', href: '/admin/offers', icon: '🏷️' },
        ].map(item => (
          <Link key={item.href} to={item.href}
            className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl hover:shadow-soft hover:border-primary/30 transition-all group text-center">
            <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
