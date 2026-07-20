import { useState, useEffect } from 'react'
import { Search, UserX, UserCheck, Eye, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { usersAPI } from '../../utils/api'
import toast from 'react-hot-toast'

// Fallback mock data when no backend users endpoint exists
const MOCK_CUSTOMERS = [
  { _id: '1', name: 'Priya Sharma', email: 'priya@example.com', phone: '9876543210', isActive: true, totalOrders: 12, totalSpent: 4520, loyaltyPoints: 4520, createdAt: new Date('2024-01-15') },
  { _id: '2', name: 'Rahul Mehta', email: 'rahul@example.com', phone: '9123456789', isActive: true, totalOrders: 8, totalSpent: 2800, loyaltyPoints: 2800, createdAt: new Date('2024-03-20') },
  { _id: '3', name: 'Ananya Patel', email: 'ananya@example.com', phone: '9988776655', isActive: false, totalOrders: 5, totalSpent: 1650, loyaltyPoints: 1650, createdAt: new Date('2024-05-10') },
]

export default function CustomerManagement() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    usersAPI.getAll({})
      .then(r => setCustomers(r.data.users || r.data || []))
      .catch(() => setCustomers(MOCK_CUSTOMERS))
      .finally(() => setLoading(false))
  }, [])

  const toggleBlock = async (customer) => {
    try {
      if (customer.isActive) { await usersAPI.block(customer._id) }
      else { await usersAPI.unblock(customer._id) }
      setCustomers(c => c.map(u => u._id === customer._id ? { ...u, isActive: !u.isActive } : u))
      toast.success(`Customer ${customer.isActive ? 'blocked' : 'unblocked'}`)
    } catch { toast.error('Action failed') }
  }

  const filtered = customers.filter(c =>
    !search || c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Customer Management</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Total Customers', customers.length, '👥'],
          ['Active', customers.filter(c => c.isActive).length, '✅'],
          ['Blocked', customers.filter(c => !c.isActive).length, '🚫'],
          ['Avg Orders', customers.length ? (customers.reduce((s, c) => s + (c.totalOrders || 0), 0) / customers.length).toFixed(1) : 0, '📦'],
        ].map(([label, val, icon]) => (
          <div key={label} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <div className="text-2xl mb-1">{icon}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{val}</div>
            <div className="text-xs text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none text-gray-900 dark:text-white" />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-12 shimmer rounded-lg" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                  {['Customer', 'Orders', 'Total Spent', 'Points', 'Status', 'Joined', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filtered.map(c => (
                  <tr key={c._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-luxury rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                          {c.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-gray-900 dark:text-white">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{c.totalOrders || 0}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">₹{(c.totalSpent || 0).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-sm text-secondary font-medium">{c.loyaltyPoints || 0}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${c.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {c.isActive ? 'Active' : 'Blocked'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {new Date(c.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => setSelected(c)} className="p-1.5 text-blue-400 hover:bg-blue-50 rounded-lg"><Eye size={14} /></button>
                        <button onClick={() => toggleBlock(c)}
                          className={`p-1.5 rounded-lg ${c.isActive ? 'text-red-400 hover:bg-red-50' : 'text-green-500 hover:bg-green-50'}`}>
                          {c.isActive ? <UserX size={14} /> : <UserCheck size={14} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-sm shadow-2xl p-6">
            <div className="flex justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Customer Profile</h3>
              <button onClick={() => setSelected(null)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                {selected.name?.charAt(0)?.toUpperCase()}
              </div>
              <h4 className="font-bold text-gray-900 dark:text-white">{selected.name}</h4>
              <p className="text-gray-400 text-sm">{selected.email}</p>
            </div>
            <div className="space-y-2 text-sm">
              {[['Phone', selected.phone], ['Orders', selected.totalOrders || 0], ['Total Spent', `₹${(selected.totalSpent||0).toLocaleString('en-IN')}`], ['Loyalty Points', selected.loyaltyPoints||0]].map(([l, v]) => (
                <div key={l} className="flex justify-between">
                  <span className="text-gray-400">{l}</span>
                  <span className="font-medium text-gray-800 dark:text-gray-200">{v}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
