import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

const GALLERY_ITEMS = [
  { id: 1, type: 'food', title: 'Butter Chicken', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80' },
  { id: 2, type: 'interior', title: 'Dining Hall', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80' },
  { id: 3, type: 'food', title: 'Biryani Royal', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80' },
  { id: 4, type: 'exterior', title: 'Restaurant Facade', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80' },
  { id: 5, type: 'food', title: 'Paneer Tikka', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80' },
  { id: 6, type: 'interior', title: 'Private Dining', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80' },
  { id: 7, type: 'food', title: 'Dessert Platter', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80' },
  { id: 8, type: 'events', title: 'Live Music Night', img: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=600&q=80' },
  { id: 9, type: 'food', title: 'Dal Makhani', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80' },
  { id: 10, type: 'interior', title: 'Bar Area', img: 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=600&q=80' },
  { id: 11, type: 'food', title: 'Masala Chai', img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80' },
  { id: 12, type: 'events', title: 'Private Party', img: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=600&q=80' },
]

const TABS = ['All', 'Food', 'Interior', 'Exterior', 'Events']

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeTab === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.type === activeTab.toLowerCase())

  return (
    <div className="pt-16 min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Hero */}
      <div className="bg-gradient-luxury text-white py-16 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-playfair font-bold mb-4">Gallery</motion.h1>
        <p className="text-white/80">A visual journey through our restaurant</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === tab ? 'bg-gradient-luxury text-white shadow-md' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <motion.div key={item.id}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}
              onClick={() => setLightbox(item)}
              className="break-inside-avoid group relative cursor-pointer overflow-hidden rounded-2xl shadow-soft hover:shadow-luxury transition-all">
              <img src={item.img} alt={item.title} className="w-full h-auto group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-sm font-medium">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <button className="absolute top-4 right-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30">
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              src={lightbox.img} alt={lightbox.title}
              className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain"
              onClick={e => e.stopPropagation()}
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-medium bg-black/50 px-5 py-2 rounded-full text-sm">
              {lightbox.title}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
