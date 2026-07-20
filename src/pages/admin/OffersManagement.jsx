import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, X, Tag, Save } from 'lucide-react'
import toast from 'react-hot-toast'

const MOCK_COUPONS = [
  { id: '1', code: 'WELCOME20', type: 'percent', discount: 20, minOrder: 200, maxDiscount: 100, expiry: '2025-12-31', active: true, uses: 145, description: '20% off for new customers' },
  { id: '2', code: 'FLAT100', type: 'flat', discount: 100, minOrder: 500, maxDiscount: 100, expiry: '2025-10-15', active: true, uses: 88, description: 'Flat ₹100 off on orders above ₹500' },
  { id: '3', code: 'SAVE50', type: 'flat', discount: 50, minOrder: 0, maxDiscount: 50, expiry: '2025-09-30', active: false, uses: 230, description: '₹50 off on any order' },
  { id: '4', code: 'BOGO', type: 'percent', discount: 50, minOrder: 600, maxDiscount: 200, expiry: '2025-11-01', active: true, uses: 42, description: 'Buy 1 Get 1 50% off' },
]

const EMPTY = { code: '', type: 'percent', discount: '', minOrder: '', maxDiscount: '', expiry: '', description: '', active: true }

export default function OffersManagement() {
  const [coupons, setCoupons] = useState(MOCK_COUPONS)
  const [modal, setModal] = useState(null)
  const [form, setForm] = useState(EMPTY)

  const openAdd = () => { setForm(EMPTY); setModal('new') }
  const openEdit = (c) => { setForm(c); setModal(c.id) }

  const handleSave = () => {
    if (!form.code.trim() || !form.discount) return toast.error('Code and discount are required')
    if (modal === 'new') {
      setCoupons(c => [...c, { ...form, id: Date.now().toString(), uses: 0 }])
      toast.success('Coupon created!')
    } else {
      setCoupons(c => c.map(x => x.id === modal ? { ...form, uses: x.uses } : x))
      toast.success('Coupon updated!')
    }
    setModal(null)
  }

  const handleDelete = (id) => {
    if (!confirm('Delete coupon?')) return
    setCoupons(c => c.filter(x => x.id !== id))
    toast.success('Deleted')
  }

  const toggleActive = (id) => {
    setCoupons(c => c.map(x => x.id === id ? { ...x, active: !x.active } : x))
  }

  const inp = `w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm focus:outline-none focus:border-secondary text-gray-900 dark:text-white`

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white">Offers & Coupons</h1>
        <button onClick={openAdd} className="flex items-center gap-2 bg-gradient-luxury text-white font-semibold px-5 py-2.5 rounded-xl hover:opacity-90">
          <Plus size={18} /> Create Coupon
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ['Total Coupons', coupons.length, '🏷️'],
          ['Active', coupons.filter(c => c.active).length, '✅'],
          ['Total Uses', coupons.reduce((s, c) => s + c.uses, 0), '📊'],
          ['Expired', coupons.filter(c => new Date(c.expiry) < new Date()).length, '⏰'],
        ].map(([l, v, icon]) => (
          <div key={l} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <div className="text-2xl mb-1">{icon}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{v}</div>
            <div className="text-xs text-gray-400 mt-0.5">{l}</div>
          </div>
        ))}
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map(coupon => {
          const expired = new Date(coupon.expiry) < new Date()
          return (
            <motion.div key={coupon.id} whileHover={{ y: -2 }}
              className={`bg-white dark:bg-gray-800 rounded-2xl border overflow-hidden transition-all ${
                !coupon.active || expired ? 'border-gray-200 dark:border-gray-700 opacity-60' : 'border-primary/20 dark:border-secondary/20 shadow-soft'
              }`}>
              {/* Ticket notch design */}
              <div className="bg-gradient-luxury p-4 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-white dark:bg-gray-800 rounded-r-full" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-white dark:bg-gray-800 rounded-l-full" />
                <div className="text-center">
                  <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Coupon Code</p>
                  <p className="text-white font-bold text-2xl tracking-widest">{coupon.code}</p>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-primary dark:text-secondary">
                    {coupon.type === 'percent' ? `${coupon.discount}% OFF` : `₹${coupon.discount} OFF`}
                  </span>
                  <button onClick={() => toggleActive(coupon.id)}
                    className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${
                      coupon.active && !expired ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                    {expired ? 'Expired' : coupon.active ? 'Active' : 'Disabled'}
                  </button>
                </div>
                <p className="text-gray-500 text-xs mb-3">{coupon.description}</p>
                <div className="space-y-1 text-xs text-gray-400">
                  {coupon.minOrder > 0 && <p>Min Order: ₹{coupon.minOrder}</p>}
                  {coupon.maxDiscount && <p>Max Discount: ₹{coupon.maxDiscount}</p>}
                  <p>Expires: {new Date(coupon.expiry).toLocaleDateString('en-IN')}</p>
                  <p>Used: {coupon.uses} times</p>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                  <button onClick={() => openEdit(coupon)}
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 py-2 rounded-lg">
                    <Edit2 size={12} /> Edit
                  </button>
                  <button onClick={() => handleDelete(coupon.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 py-2 rounded-lg">
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white">{modal === 'new' ? 'Create Coupon' : 'Edit Coupon'}</h3>
                <button onClick={() => setModal(null)}><X size={18} className="text-gray-400" /></button>
              </div>
              <div className="p-5 grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Coupon Code *</label>
                  <input value={form.code} onChange={e => setForm({...form, code: e.target.value.toUpperCase()})} placeholder="SAVE50" className={inp} />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Type</label>
                  <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className={inp}>
                    <option value="percent">Percentage</option>
                    <option value="flat">Flat Amount</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Discount *</label>
                  <input type="number" value={form.discount} onChange={e => setForm({...form, discount: e.target.value})} placeholder={form.type === 'percent' ? '20' : '100'} className={inp} />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Min Order (₹)</label>
                  <input type="number" value={form.minOrder} onChange={e => setForm({...form, minOrder: e.target.value})} placeholder="0" className={inp} />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Max Discount (₹)</label>
                  <input type="number" value={form.maxDiscount} onChange={e => setForm({...form, maxDiscount: e.target.value})} placeholder="500" className={inp} />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Expiry Date</label>
                  <input type="date" value={form.expiry} onChange={e => setForm({...form, expiry: e.target.value})} className={inp} />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs text-gray-500 mb-1 font-medium">Description</label>
                  <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Short description" className={inp} />
                </div>
              </div>
              <div className="flex gap-3 p-5 border-t border-gray-100 dark:border-gray-700">
                <button onClick={() => setModal(null)} className="flex-1 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50">Cancel</button>
                <button onClick={handleSave} className="flex-1 flex items-center justify-center gap-2 bg-gradient-luxury text-white py-2.5 rounded-xl text-sm font-semibold hover:opacity-90">
                  <Save size={14} /> Save
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
