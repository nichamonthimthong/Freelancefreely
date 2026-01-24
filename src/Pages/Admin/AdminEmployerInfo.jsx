import { useState } from "react"
import { Link } from "react-router-dom"
import { User } from "lucide-react"

const initialEmployers = [
  { id: 1, name: "ผู้ว่าจ้าง 1", usageRights: true, blocked: true },
  { id: 2, name: "ผู้ว่าจ้าง 2", usageRights: false, blocked: false },
  { id: 3, name: "ผู้ว่าจ้าง 3", usageRights: true, blocked: false },
  { id: 4, name: "ผู้ว่าจ้าง 4", usageRights: false, blocked: true },
  { id: 5, name: "ผู้ว่าจ้าง 5", usageRights: true, blocked: false },
]

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 ${
        checked ? "bg-indigo-600" : "bg-slate-200"
      }`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
          checked ? "left-[calc(100%-1.25rem)]" : "left-1"
        }`}
      />
    </button>
  )
}

export default function AdminEmployerInfo() {
  const [employers, setEmployers] = useState(initialEmployers)

  const toggleUsageRights = (id) => {
    setEmployers((prev) =>
      prev.map((e) => (e.id === id ? { ...e, usageRights: !e.usageRights } : e))
    )
  }

  const toggleBlock = (id) => {
    setEmployers((prev) =>
      prev.map((e) => (e.id === id ? { ...e, blocked: !e.blocked } : e))
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <User size={24} className="text-indigo-400" />
        รายชื่อผู้ว่าจ้าง
      </h1>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="py-4 px-4 text-slate-800 font-semibold">
                รายชื่อผู้ว่าจ้าง
              </th>
              <th className="py-4 px-4 text-slate-800 font-semibold text-center">
                สิทธิ์การใช้งาน
              </th>
              <th className="py-4 px-4 text-slate-800 font-semibold text-center">
                สถานะการใช้งาน
              </th>
              <th className="py-4 px-4 text-slate-800 font-semibold text-center">
                แชท
              </th>
            </tr>
          </thead>
          <tbody>
            {employers.map((emp) => (
              <tr
                key={emp.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/profile/${emp.id}`}
                      className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <User size={20} className="text-slate-500" />
                    </Link>
                    <span className="font-medium text-slate-800">
                      {emp.name}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <Toggle
                    checked={emp.usageRights}
                    onChange={() => toggleUsageRights(emp.id)}
                  />
                </td>
                <td className="py-4 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => toggleBlock(emp.id)}
                    className="px-4 py-2 rounded-full text-white text-sm font-medium bg-indigo-600 hover:bg-indigo-500 transition-colors"
                  >
                    {emp.blocked ? "บล็อค" : "บัญชีใช้งานปกติ"}
                  </button>
                </td>
                <td className="py-4 px-4 text-center">
                  <Link
                    to={`/chat/${emp.id}`}
                    className="inline-block px-4 py-2 rounded-full text-white text-sm font-medium bg-indigo-600 hover:bg-indigo-500 transition-colors"
                  >
                    คลิก
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
