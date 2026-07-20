import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Package, Plus, Edit2, TrendingDown, X, Save } from 'lucide-react'
import toast from 'react-hot-toast'

const INITIAL_INVENTORY = [
  { id: '1', name: 'Chicken', category: 'Protein', unit: 'kg', current: 15, minimum: 10, capacity: 50, lastUpdated: new Date() },
  { id: '2', name: 'Tomatoes', category: 'Vegetable', unit: 'kg', current: 3, minimum: 8, capacity: 30, lastUpdated: new Date() },
  { id: '3', name: 'Basmati Rice', category: 'Grain', unit: 'kg', current: 45, minimum: 20, capacity: 100, lastUpdated: new Date() },
  { id: '4', name: 'Paneer', category: 'Dairy', unit: 'kg', current: 8, minimum: 5, capacity: 20, lastUpdated: new Date() },
  { id: '5', name: 'Cream', category: 'Dairy', unit: 'L', current: 0, minimum: 5, capacity: 15, lastUpdated: new Date() },
  { id: '6', name: 'Cooking Oil', category: 'Oil', unit: 'L', current: 12, minimum: 10, capacity: 40, lastUpdated: new Date() },
  { id: '7', name: 'Onions', category: 'Vegetable', unit: 'kg', current: 20, minimum: 10, capacity: 50, lastUpdated: new Date() },
  { id: '8', name: 'Spice Mix', category: 'Spice', unit: 'kg', current: 2, minimum: 3, capacity: 10, lastUpdated: new Date() },
]

function getStatus(item) {
  if (item.current === 0) return 'out'
  if (item.current < item.minimum) return 'low'
  return 'ok'
}

export default function InventoryManagement() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(null)

  const openEdit = (item) => { setForm({ ...item }); setModal(item.id) }
  const openAdd = () => { setForm({ id: '', name: '', category: '', unit: 'kg', current: '', minimum: '', capacity: '' }); setModal('new') }

  const handleSave = () => {
    if (!form.name || form.current === '') return toast.error('Fill all required fields')
    if (modal === 'new') {
      setInventory(i => [...i, { ...form, id: Date.now().toString(), lastUpdated: new Date() }])
      toast.success('Item added')
    } else {
      setInventory(i => i.map(x => x.id === modal ? { ...form, lastUpdated: new Date() } : x))
      toast.success('Updated')
    }
    setModal(null)
  }

  const outOfStock = inventory.filter(i => getStatus(i) === 'out')
  const lowStock = inventory.filter(i => getStatus(i) === 'low')

  const inp = `w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white`

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Inventory</h1>
        <button onClick={openAdd} className="flex items-center gap-2 bg-gradient-luxury text-white font-semibold px-5 py-2.5 rounded-xl hover:opacity-90">
          <Plus size={18} /> Add Item
        </button>
      </div>

      {/* Alerts */}
      {(outOfStock.length > 0 || lowStock.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {outOfStock.length > 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-semibold mb-2">
                <X size={16} /> Out of Stock ({outOfStock.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {outOfStock.map(i => <span key={i.id} className="text-xs bg-red-100 dark:bg-red-800/40 text-red-700 dark:text-red-300 px-2 py-1 rounded-full">{i.name}</span>)}
              </div>
            </div>
          )}
          {lowStock.length > 0 && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-2xl p-4">
              <div className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400 font-semibold mb-2">
                <AlertTriangle size={16} /> Low Stock ({lowStock.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {lowStock.map(i => <span key={i.id} className="text-xs bg-yellow-100 dark:bg-yellow-800/40 text-yellow-700 dark:text-yellow-300 px-2 py-1 rounded-full">{i.name}</span>)}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Total Items', inventory.length, <Package size={18} />, 'text-blue-500 bg-blue-50 dark:bg-blue-900/20'],
          ['OK', inventory.filter(i => getStatus(i)==='ok').length, '✅', 'text-green-500 bg-green-50 dark:bg-green-900/20'],
          ['Low Stock', lowStock.length, <TrendingDown size={18} />, 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'],
          ['Out of Stock', outOfStock.length, <AlertTriangle size={18} />, 'text-red-500 bg-red-50 dark:bg-red-900/20'],
        ].map(([l, v, icon, cls]) => (
          <div key={l} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm mb-3 ${cls}`}>{icon}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{v}</div>
            <div className="text-xs text-gray-400 mt-0.5">{l}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/30">
                {['Item', 'Category', 'Current Stock', 'Minimum', 'Status', 'Last Updated', 'Action'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {inventory.map(item => {
                const status = getStatus(item)
                const pct = Math.min(100, (item.current / item.capacity) * 100)
                return (
                  <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/20">
                    <td className="px-4 py-3 font-medium text-sm text-gray-900 dark:text-white">{item.name}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      <span className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">{item.category}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className={`font-semibold text-sm ${status === 'out' ? 'text-red-500' : status === 'low' ? 'text-yellow-500' : 'text-gray-900 dark:text-white'}`}>
                          {item.current} {item.unit}
                        </span>
                        <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${status === 'out' ? 'bg-red-500' : status === 'low' ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">{item.minimum} {item.unit}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        status === 'out' ? 'bg-red-100 text-red-700' :
                        status === 'low' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {status === 'out' ? 'Out of Stock' : status === 'low' ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {new Date(item.lastUpdated).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => openEdit(item)} className="p-2 text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg">
                        <Edit2 size={14} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white">{modal === 'new' ? 'Add Item' : 'Update Stock'}</h3>
              <button onClick={() => setModal(null)}><X size={18} className="text-gray-400" /></button>
            </div>
            <div className="p-5 grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="block text-xs text-gray-500 mb-1 font-medium">Item Name</label>
                <input value={form?.name || ''} onChange={e => setForm(f => ({...f, name: e.target.value}))} className={inp} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 font-medium">Category</label>
                <input value={form?.category || ''} onChange={e => setForm(f => ({...f, category: e.target.value}))} className={inp} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 font-medium">Unit</label>
                <select value={form?.unit || 'kg'} onChange={e => setForm(f => ({...f, unit: e.target.value}))} className={inp}>
                  {['kg', 'g', 'L', 'ml', 'pieces', 'units'].map(u => <option key={u}>{u}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 font-medium">Current Stock</label>
                <input type="number" value={form?.current || ''} onChange={e => setForm(f => ({...f, current: Number(e.target.value)}))} className={inp} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1 font-medium">Minimum Stock</label>
                <input type="number" value={form?.minimum || ''} onChange={e => setForm(f => ({...f, minimum: Number(e.target.value)}))} className={inp} />
              </div>
              <div className="col-span-2">
                <label className="block text-xs text-gray-500 mb-1 font-medium">Capacity</label>
                <input type="number" value={form?.capacity || ''} onChange={e => setForm(f => ({...f, capacity: Number(e.target.value)}))} className={inp} />
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-gray-100 dark:border-gray-700">
              <button onClick={() => setModal(null)} className="flex-1 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-600 dark:text-gray-400">Cancel</button>
              <button onClick={handleSave} className="flex-1 flex items-center justify-center gap-2 bg-gradient-luxury text-white py-2.5 rounded-xl text-sm font-semibold">
                <Save size={14} /> Save
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
