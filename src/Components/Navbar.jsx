import { Link, useNavigate } from "react-router-dom"
import { Briefcase , User, LogOut, Settings, MessageCircleMore } from "lucide-react"
import { useState, useRef, useEffect } from "react"

const Navbar = () => {
  const navigate = useNavigate()
  const [openProfile, setOpenProfile] = useState(false)
  const dropdownRef = useRef(null)

  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    setOpenProfile(false)
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    navigate("/login")
  }

  // ✅ click นอก dropdown ให้ปิด
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenProfile(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <nav className="bg-slate-950 text-white sticky top-0 z-50 shadow-2xl backdrop-blur-md bg-opacity-90">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="bg-indigo-600 p-2 rounded-xl rotate-12">
                <Briefcase size={20} />
              </div>
              <span className="text-2xl font-extrabold bg-clip-text text-transparent hidden bg-gradient-to-r from-indigo-400 to-cyan-400 md:block">FreelanceDevHub</span>
            </div>
          </Link>

          {/* Menu */}
          <div className="text-xs md:text-sm md:flex items-center space-x-8 "></div>

          {/* Right */}
          <div className="md:flex items-center gap-2 relative">
            {!user ? (
              <>
                <Link to="/" onClick={() => setOpenProfile(false)} className="text-gray-300 hover:text-indigo-400">
                  Jobboard
                </Link>
                <span className="h-6 border-1 border-gray-700" />
                <Link to="/login" className="text-xs md:text-sm bg-indigo-600 px-5 py-2 mr-0 rounded-full md:py-0 md:px-0  md:bg-transparent text-gray-300 hover:text-indigo-400 ">
                  เข้าสู่ระบบ
                </Link>
                <Link to="/register" className="text-xs md:text-sm hidden md:block bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-full">
                  ลงทะเบียน
                </Link>
              </>
            ) : (
              <div ref={dropdownRef} className="relative flex gap-4 items-center">
                <Link to="/jobboard" onClick={() => setOpenProfile(false)} className="text-gray-300 hover:text-indigo-400">
                  Jobboard
                </Link>
                <span className="h-6 border-1 border-gray-700" />
                {/* chat */}
                <Link to="/chat" className="text-gray-300 hover:text-indigo-400">
                  <MessageCircleMore size={20} />
                </Link>
                {/* Avatar */}
                <button onClick={() => setOpenProfile(!openProfile)} className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center hover:bg-indigo-500">
                  <User size={18} />
                </button>

                {/* Dropdown */}
                {openProfile && (
                  <div className="absolute right-0 top-12 w-56 text-xs md:text-sm bg-slate-900 rounded-xl shadow-2xl border border-slate-800">
                    <div className="px-4 py-3 border-b border-slate-800">
                      <p className="text-sm font-semibold">{user.name}</p>
                      <p className="text-xs text-slate-400 truncate">{user.email}</p>
                    </div>

                    <div className="py-1 px-2 space-y-1">
                      <Link to="/profile" onClick={() => setOpenProfile(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-md">
                        <User size={15} /> โปรไฟล์
                      </Link>
                      <Link to="/freelancerprofile" onClick={() => setOpenProfile(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-md">
                        <User size={15} /> โปรไฟล์ฟรีแลนซ์
                      </Link>
                      <Link to="/favorites" onClick={() => setOpenProfile(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-md">
                        <Briefcase size={15} /> งานที่ชื่นชอบ
                      </Link>

                      <Link to="/settings" onClick={() => setOpenProfile(false)} className="flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-md">
                        <Settings size={15} /> ตั้งค่า
                      </Link>
                    </div>

                    <div className="border-t border-slate-800 p-2">
                      <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-slate-800 rounded-md">
                        <LogOut size={15} /> ออกจากระบบ
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
