import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminTopbar from '../components/admin/AdminTopbar'

export default function AdminLayout({ darkMode, toggleDarkMode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className={`${darkMode ? 'dark' : ''} flex h-screen overflow-hidden`}>
      {/* Sidebar */}
      <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} darkMode={darkMode} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <AdminTopbar
          toggleSidebar={() => setSidebarOpen(o => !o)}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        {/* Scrollable page content */}
        <main className={`flex-1 overflow-y-auto p-4 sm:p-6 ${
          darkMode
            ? 'bg-gray-950 text-gray-100'
            : 'bg-gray-50 text-gray-900'
        }`}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
