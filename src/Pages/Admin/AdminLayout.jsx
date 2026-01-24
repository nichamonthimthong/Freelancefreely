import { Outlet, Link, useLocation } from "react-router-dom"
import { User, Briefcase } from "lucide-react"

const navItems = [
  { path: "/admin/profile", label: "แอดมิน" },
  { path: "/admin/freelancer-info", label: "ข้อมูลฟรีแลนซ์" },
  { path: "/admin/employer-info", label: "ข้อมูลผู้จ้าง" },
  { path: "/admin/employer-reports", label: "รายงานจากผู้จ้าง" },
]

export default function AdminLayout() {
  const location = useLocation()

  const user = JSON.parse(localStorage.getItem("user")) || {}

  return (
    <div className="min-h-screen flex font-['Prompt',sans-serif] bg-slate-900">
      {/* Sidebar - สไตล์เดียวกับ Navbar dropdown */}
      <aside className="w-56 shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col">
        <div className="p-6 pt-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block py-3 px-4 rounded-xl font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-indigo-600 text-white"
                  : "text-gray-300 hover:bg-slate-800 hover:text-indigo-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Header - สไตล์เดียวกับ Navbar (bg-slate-950) */}
        <header className="bg-slate-950 text-white shrink-0 shadow-2xl relative z-20">
          <div className="flex items-center justify-between h-16 px-6">
            <Link to="/admin/profile" className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-xl rotate-12">
                <Briefcase size={20} />
              </div>
              <span className="text-lg font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 hidden sm:inline">
                Admin
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <Link to="/jobboard" className="text-sm text-gray-300 hover:text-indigo-400 transition-colors">Jobboard</Link>
              <span className="text-sm text-gray-300">ผู้ว่าจ้าง</span>
              <span className="text-sm text-gray-300">ฟรีแลนซ์</span>
              <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center overflow-hidden">
                {user?.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={18} className="text-white" />
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Separator - gradient เหมือนโปรเจกต์ */}
        <div className="h-1 bg-gradient-to-r from-indigo-600 to-cyan-500 shrink-0 relative z-20" />

        {/* Background effect - เหมือน WebLayout */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-auto relative z-10 p-6 min-h-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
