import { useState } from "react"
import { Mail, Send, ArrowLeft, CheckCircle } from "lucide-react"
import { Link } from "react-router-dom"
import axios from "axios"
import Input from "../../Components/Input"

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email) {
      setError("กรุณากรอกอีเมล")
      return
    }

    try {
      setLoading(true)
      setError("")

      await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email,
      })

      setSuccess(true)
    } catch {
      // 🔐 ไม่โชว์ error จริง
      setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mt-12 bg-white rounded-3xl shadow-2xl shadow-black/20 overflow-hidden border border-slate-100">
      {/* Header */}
      <div className="px-8 pt-8 pb-6 text-center">
        <div className="mx-auto w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-indigo-600">
          <Send size={22} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
          ลืมรหัสผ่าน
        </h2>
        <p className="text-slate-500 text-sm">
          กรอกอีเมลเพื่อรับลิงก์ตั้งรหัสผ่านใหม่
        </p>
      </div>

      <div className="px-8 pb-8">
        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="อีเมล"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError("")
              }}
              icon={Mail}
              placeholder="name@example.com"
              error={error}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 py-3.5 rounded-xl font-bold text-white
                bg-gradient-to-r from-indigo-600 to-violet-600
                hover:from-indigo-700 hover:to-violet-700
                disabled:opacity-70"
            >
              {loading ? "กำลังส่งลิงก์..." : "ส่งลิงก์รีเซ็ตรหัสผ่าน"}
            </button>

            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-indigo-600"
            >
              <ArrowLeft size={16} />
              กลับไปหน้าเข้าสู่ระบบ
            </Link>
          </form>
        ) : (
          <div className="text-center space-y-4">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle size={22} />
            </div>

            <p className="text-slate-700 text-sm">
              ถ้ามีอีเมลนี้ในระบบ  
              เราได้ส่งลิงก์ตั้งรหัสผ่านใหม่ไปให้แล้ว
            </p>

            <Link
              to="/login"
              className="inline-block mt-4 font-bold text-indigo-600 hover:text-indigo-500"
            >
              กลับไปหน้าเข้าสู่ระบบ
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default ForgotPassword
