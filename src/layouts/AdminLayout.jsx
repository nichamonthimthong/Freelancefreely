import { useState } from "react"
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom"
import { 
  LayoutDashboard, Users, FileWarning, History, LogOut, Menu, X, Shield 
} from "lucide-react"

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    // ล้างค่าและ redirect
    localStorage.clear()
    navigate("/login")
  }

  // เมนูนำทาง
  const navItems = [
    { label: "แดชบอร์ด", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "จัดการผู้ใช้", path: "/admin/users", icon: Users },
    { label: "เรื่องร้องเรียน", path: "/admin/reports", icon: FileWarning },
    { label: "ประวัติการรายงาน", path: "/admin/report-history", icon: History },
  ]

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      
      {/* --- Mobile Header --- */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 text-white z-50 flex items-center justify-between px-4 py-3 shadow-md">
        <div className="flex items-center gap-2 font-bold">
            <Shield className="text-indigo-400" /> Admin Panel
        </div>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg">
          <Menu size={24} />
        </button>
      </div>

      {/* --- Overlay for Mobile --- */}
      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- Sidebar --- */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col transition-transform duration-300 ease-in-out shadow-xl
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-700">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Shield className="text-indigo-400" size={24} /> 
            <span>Admin</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                  isActive 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/50" 
                    : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                }`}
              >
                <item.icon size={20} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-slate-800 hover:text-red-300 rounded-xl transition-colors font-medium"
          >
            <LogOut size={20} />
            ออกจากระบบ
          </button>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="flex-1 overflow-auto pt-16 md:pt-0 scroll-smooth">
        <div className="p-4 md:p-8 max-w-7xl mx-auto min-h-full">
           <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout