import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Check, X, Eye, Calendar } from 'lucide-react'
import { reservationsAPI } from '../../utils/api'
import toast from 'react-hot-toast'

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Approved: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Completed: 'bg-blue-100 text-blue-700',
}

export default function ReservationManagement() {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    reservationsAPI.getAll({})
      .then(r => setReservations(r.data.reservations || r.data || []))
      .catch(() => {}).finally(() => setLoading(false))
  }, [])

  const handleStatus = async (id, status) => {
    try {
      await reservationsAPI.updateStatus(id, status)
      setReservations(r => r.map(res => res._id === id ? { ...res, status } : res))
      if (selected?._id === id) setSelected(s => ({ ...s, status }))
      toast.success(`Reservation ${status.toLowerCase()}`)
    } catch { toast.error('Failed to update') }
  }

  const filtered = reservations.filter(r => {
    const matchStatus = statusFilter === 'All' || r.status === statusFilter
    const matchSearch = !search || r.name?.toLowerCase().includes(search.toLowerCase()) || r.email?.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchSearch
  })

  const counts = ['Pending','Approved','Rejected','Completed'].reduce((acc, s) => ({...acc, [s]: reservations.filter(r => r.status === s).length }), {})

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Reservations</h1>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(counts).map(([status, count]) => (
          <div key={status} className={`p-4 rounded-xl border ${status === 'Pending' ? 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200' : status === 'Approved' ? 'bg-green-50 dark:bg-green-900/10 border-green-200' : status === 'Rejected' ? 'bg-red-50 dark:bg-red-900/10 border-red-200' : 'bg-blue-50 dark:bg-blue-900/10 border-blue-200'}`}>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{status}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..."
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none w-64 text-gray-900 dark:text-white" />
        </div>
        {['All', 'Pending', 'Approved', 'Rejected', 'Completed'].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${statusFilter === s ? 'bg-gradient-luxury text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-14 shimmer rounded-lg" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12">
            <Calendar size={36} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-400">No reservations found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                  {['Guest', 'Date & Time', 'Guests', 'Occasion', 'Seating', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {filtered.map(res => (
                  <tr key={res._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-sm text-gray-900 dark:text-white">{res.name}</p>
                      <p className="text-xs text-gray-400">{res.email}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                      <p>{new Date(res.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      <p className="text-xs text-gray-400">{res.time}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">{res.guests}</td>
                    <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{res.occasion || '—'}</td>
                    <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{res.seating || 'Indoor'}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[res.status] || 'bg-gray-100 text-gray-600'}`}>
                        {res.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {res.status === 'Pending' && <>
                          <button onClick={() => handleStatus(res._id, 'Approved')}
                            className="p-1.5 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg" title="Approve">
                            <Check size={14} />
                          </button>
                          <button onClick={() => handleStatus(res._id, 'Rejected')}
                            className="p-1.5 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg" title="Reject">
                            <X size={14} />
                          </button>
                        </>}
                        {res.status === 'Approved' && (
                          <button onClick={() => handleStatus(res._id, 'Completed')}
                            className="text-xs text-blue-500 hover:underline px-2 font-medium">
                            Complete
                          </button>
                        )}
                        <button onClick={() => setSelected(res)} className="p-1.5 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                          <Eye size={14} />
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

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Reservation Details</h3>
              <button onClick={() => setSelected(null)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="space-y-3 text-sm">
              {[
                ['Guest', selected.name], ['Email', selected.email], ['Phone', selected.phone],
                ['Date', new Date(selected.date).toLocaleDateString('en-IN')], ['Time', selected.time],
                ['Guests', selected.guests], ['Occasion', selected.occasion || '—'],
                ['Seating', selected.seating || 'Indoor'], ['Status', selected.status],
                ['Instructions', selected.instructions || '—'],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <span className="text-gray-400 w-24 shrink-0">{label}:</span>
                  <span className="text-gray-800 dark:text-gray-200 font-medium">{value}</span>
                </div>
              ))}
            </div>
            {selected.status === 'Pending' && (
              <div className="flex gap-3 mt-5">
                <button onClick={() => { handleStatus(selected._id, 'Approved'); setSelected(null) }}
                  className="flex-1 bg-green-500 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-green-600">
                  Approve
                </button>
                <button onClick={() => { handleStatus(selected._id, 'Rejected'); setSelected(null) }}
                  className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-red-600">
                  Reject
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  )
}
