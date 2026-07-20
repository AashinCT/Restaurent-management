import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Download, TrendingUp, TrendingDown } from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts'
import { ordersAPI } from '../../utils/api'

const COLORS = ['#6D071A', '#D4AF37', '#FF7A00', '#00C853', '#2196F3']

const MONTHLY_DATA = [
  { month: 'Jan', revenue: 85000, orders: 245, customers: 189 },
  { month: 'Feb', revenue: 92000, orders: 268, customers: 201 },
  { month: 'Mar', revenue: 78000, orders: 223, customers: 175 },
  { month: 'Apr', revenue: 105000, orders: 312, customers: 248 },
  { month: 'May', revenue: 118000, orders: 345, customers: 267 },
  { month: 'Jun', revenue: 134000, orders: 398, customers: 312 },
  { month: 'Jul', revenue: 142000, orders: 415, customers: 330 },
]

const TOP_FOODS = [
  { name: 'Butter Chicken', orders: 234, revenue: 74880 },
  { name: 'Biryani Royal', orders: 198, revenue: 75240 },
  { name: 'Dal Makhani', orders: 176, revenue: 50864 },
  { name: 'Paneer Tikka', orders: 165, revenue: 46200 },
  { name: 'Masala Chai', orders: 412, revenue: 20600 },
]

const CATEGORY_DATA = [
  { name: 'Main Course', value: 38 }, { name: 'Biryani', value: 22 },
  { name: 'Starters', value: 18 }, { name: 'Beverages', value: 12 }, { name: 'Desserts', value: 10 }
]

export default function ReportsPage() {
  const [period, setPeriod] = useState('monthly')
  const [analytics, setAnalytics] = useState(null)

  useEffect(() => {
    ordersAPI.getAnalytics().then(r => setAnalytics(r.data.analytics)).catch(() => {})
  }, [])

  const currentRevenue = MONTHLY_DATA[MONTHLY_DATA.length - 1].revenue
  const prevRevenue = MONTHLY_DATA[MONTHLY_DATA.length - 2].revenue
  const growthPct = (((currentRevenue - prevRevenue) / prevRevenue) * 100).toFixed(1)

  const exportCSV = () => {
    const csv = ['Month,Revenue,Orders,Customers',
      ...MONTHLY_DATA.map(r => `${r.month},${r.revenue},${r.orders},${r.customers}`)
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'report.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const summaryCards = [
    { label: 'Total Revenue', value: `₹${((analytics?.totalRevenue || 0) / 1000).toFixed(1)}K`, sub: `+${growthPct}% vs last month`, up: true },
    { label: 'Total Orders', value: analytics?.totalOrders || MONTHLY_DATA.reduce((s, d) => s + d.orders, 0), sub: 'All time', up: true },
    { label: 'Avg Order Value', value: `₹${analytics?.averageOrderValue?.toFixed(0) || Math.floor(MONTHLY_DATA.reduce((s, d) => s + d.revenue, 0) / MONTHLY_DATA.reduce((s, d) => s + d.orders, 0))}`, sub: 'Per order', up: true },
    { label: 'Monthly Growth', value: `${growthPct}%`, sub: 'Revenue growth', up: Number(growthPct) > 0 },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Business intelligence dashboard</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1 gap-1">
            {['weekly', 'monthly', 'yearly'].map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all ${period === p ? 'bg-white dark:bg-gray-700 shadow text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                {p}
              </button>
            ))}
          </div>
          <button onClick={exportCSV}
            className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download size={15} /> Export CSV
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
            <p className="text-gray-500 text-sm mb-1">{card.label}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">{card.value}</p>
            <div className={`flex items-center gap-1 text-xs mt-1 font-medium ${card.up ? 'text-green-500' : 'text-red-400'}`}>
              {card.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {card.sub}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Revenue Area Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
        <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={MONTHLY_DATA}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6D071A" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6D071A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}K`} />
            <Tooltip formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']} />
            <Area type="monotone" dataKey="revenue" stroke="#6D071A" strokeWidth={2.5} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Monthly Orders</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MONTHLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="orders" fill="#D4AF37" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-6">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({name, percent}) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false} fontSize={10}>
                {CATEGORY_DATA.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={v => [`${v}%`, 'Share']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Foods Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="p-5 border-b border-gray-100 dark:border-gray-700">
          <h2 className="font-semibold text-gray-900 dark:text-white">Best Selling Dishes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                <th className="text-left text-xs font-semibold text-gray-500 uppercase px-5 py-3">Rank</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Dish</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Orders</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Revenue</th>
                <th className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">Share</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {TOP_FOODS.map((food, i) => {
                const totalOrders = TOP_FOODS.reduce((s, f) => s + f.orders, 0)
                return (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700/20">
                    <td className="px-5 py-3">
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        i === 0 ? 'bg-yellow-100 text-yellow-700' : i === 1 ? 'bg-gray-100 text-gray-600' : i === 2 ? 'bg-orange-100 text-orange-600' : 'bg-gray-50 dark:bg-gray-700 text-gray-500'
                      }`}>
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900 dark:text-white text-sm">{food.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{food.orders}</td>
                    <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white text-sm">₹{food.revenue.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                          <div className="bg-gradient-luxury h-1.5 rounded-full" style={{ width: `${(food.orders / totalOrders) * 100}%` }} />
                        </div>
                        <span className="text-xs text-gray-400">{((food.orders / totalOrders) * 100).toFixed(0)}%</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
