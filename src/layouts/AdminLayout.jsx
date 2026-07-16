import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminTopbar from '../components/admin/AdminTopbar'

export default function AdminLayout({ darkMode, toggleDarkMode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="flex">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebarOpen} darkMode={darkMode} />
        <div className="flex-1 flex flex-col">
          <AdminTopbar 
            toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
            darkMode={darkMode} 
            toggleDarkMode={toggleDarkMode} 
          />
          <main className={`flex-1 p-6 overflow-auto ${darkMode ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}`}>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
