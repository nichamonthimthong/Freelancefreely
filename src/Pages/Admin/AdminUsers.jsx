import { useState, useEffect } from "react"
import { Search, CheckCircle, Ban, Loader2 } from "lucide-react"
import api from "../../api/axios" // ตรวจสอบ path ให้ถูกต้อง

const AdminUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  // 1. Fetch Users
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const res = await api.get("/users") // API เส้นดึง User ทั้งหมด
      setUsers(res.data)
    } catch (err) {
      console.error("Failed to fetch users", err)
    } finally {
      setLoading(false)
    }
  }

  // 2. Toggle Status (Ban/Active)
  const toggleStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "banned" : "active"
      
      // ส่งค่าไป update ที่ backend
      await api.patch(`/users/${id}/status`, { status: newStatus })
      
      // update state หน้าบ้านทันทีไม่ต้องโหลดใหม่
      setUsers(users.map(u => 
        u._id === id ? { ...u, status: newStatus } : u
      ))
    } catch (err) {
      alert("เกิดข้อผิดพลาดในการอัปเดตสถานะ")
      console.error(err)
    }
  }

  // Filter Search
  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin text-indigo-600" size={40}/></div>

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-800">จัดการผู้ใช้</h1>
            <p className="text-slate-500 text-sm">รายชื่อสมาชิกทั้งหมด {users.length} คน</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="ค้นหาชื่อ หรือ อีเมล..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none w-full md:w-64"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase">
                <th className="px-6 py-4 font-semibold">ผู้ใช้งาน</th>
                <th className="px-6 py-4 font-semibold">สถานะ</th>
                <th className="px-6 py-4 font-semibold">บทบาท</th>
                <th className="px-6 py-4 font-semibold">วันที่สมัคร</th>
                <th className="px-6 py-4 font-semibold text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{user.name}</div>
                    <div className="text-sm text-slate-500">{user.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      user.status === 'active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {user.status === 'active' ? <CheckCircle size={12}/> : <Ban size={12}/>}
                      {user.status === 'active' ? 'ปกติ' : 'ถูกระงับ'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600 text-sm capitalize">{user.role}</td>
                  <td className="px-6 py-4 text-slate-500 text-sm">
                    {new Date(user.created_at || user.createdAt).toLocaleDateString('th-TH')}
                  </td>
                  <td className="px-6 py-4 text-right">
                     <button 
                        onClick={() => toggleStatus(user._id, user.status)}
                        className={`text-sm font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                             user.status === 'active' 
                             ? 'border-red-200 text-red-600 hover:bg-red-50' 
                             : 'border-green-200 text-green-600 hover:bg-green-50'
                        }`}
                     >
                        {user.status === 'active' ? 'ระงับบัญชี' : 'ปลดแบน'}
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminUsers