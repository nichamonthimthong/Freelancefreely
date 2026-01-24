import { Link } from "react-router-dom"
import { User, Mail, Shield, Settings } from "lucide-react"

export default function AdminProfile() {
  const user = JSON.parse(localStorage.getItem("user")) || {}

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Shield size={24} className="text-indigo-400" />
        โปรไฟล์แอดมิน
      </h1>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="px-8 pt-8 pb-6 text-center border-b border-slate-100">
          <div className="mx-auto w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mb-4 overflow-hidden shrink-0">
            {user?.profilePicture ? (
              <img
                src={user.profilePicture}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <User size={40} className="text-indigo-600" />
            )}
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mb-1">{user?.name || "แอดมิน"}</h2>
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1.5">
            <Mail size={14} />
            {user?.email || "-"}
          </p>
        </div>

        <div className="p-6 space-y-3">
          <Link
            to="/myprofile"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 transition-colors group"
          >
            <User size={18} className="text-slate-500 group-hover:text-indigo-600" />
            <span className="font-medium text-slate-800 group-hover:text-indigo-600">ดูโปรไฟล์ของฉัน</span>
          </Link>
          <Link
            to="/settings"
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 transition-colors group"
          >
            <Settings size={18} className="text-slate-500 group-hover:text-indigo-600" />
            <span className="font-medium text-slate-800 group-hover:text-indigo-600">ตั้งค่า</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
