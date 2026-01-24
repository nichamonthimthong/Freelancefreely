import { useState } from "react"
import { Link } from "react-router-dom"
import { User } from "lucide-react"

const initialFreelancers = [
  { id: 1, name: "ฟรีแลนซ์ 1", usageRights: true, blocked: false },
  { id: 2, name: "ฟรีแลนซ์ 2", usageRights: false, blocked: true },
  { id: 3, name: "ฟรีแลนซ์ 3", usageRights: true, blocked: false },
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

export default function AdminFreelancerInfo() {
  const [freelancers, setFreelancers] = useState(initialFreelancers)

  const toggleUsageRights = (id) => {
    setFreelancers((prev) =>
      prev.map((f) => (f.id === id ? { ...f, usageRights: !f.usageRights } : f))
    )
  }

  const toggleBlock = (id) => {
    setFreelancers((prev) =>
      prev.map((f) => (f.id === id ? { ...f, blocked: !f.blocked } : f))
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <User size={24} className="text-indigo-400" />
        รายชื่อฟรีแลนซ์
      </h1>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="py-4 px-4 text-slate-800 font-semibold">
                รายชื่อฟรีแลนซ์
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
            {freelancers.map((f) => (
              <tr
                key={f.id}
                className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <Link
                      to={`/profile/${f.id}`}
                      className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <User size={20} className="text-slate-500" />
                    </Link>
                    <span className="font-medium text-slate-800">{f.name}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <Toggle
                    checked={f.usageRights}
                    onChange={() => toggleUsageRights(f.id)}
                  />
                </td>
                <td className="py-4 px-4 text-center">
                  <button
                    type="button"
                    onClick={() => toggleBlock(f.id)}
                    className="px-4 py-2 rounded-full text-white text-sm font-medium bg-indigo-600 hover:bg-indigo-500 transition-colors"
                  >
                    {f.blocked ? "บล็อค" : "บัญชีใช้งานปกติ"}
                  </button>
                </td>
                <td className="py-4 px-4 text-center">
                  <Link
                    to={`/chat/${f.id}`}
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
