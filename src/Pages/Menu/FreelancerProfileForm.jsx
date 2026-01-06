import { useEffect, useState } from "react"
import api from "../../api/axios"

const FreelancerProfileForm = () => {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({
    title: "",
    bio: "",
    skills: "",
    rate: "",
    experience: "",
    location: "",
  })

  useEffect(() => {
    api.get("/freelancers/me")
      .then(res => {
        if (res.data) {
          setProfile(res.data)
          setForm({
            ...res.data,
            skills: res.data.skills.join(", "),
          })
        }
      })
      .catch(() => {})
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const payload = {
      ...form,
      skills: form.skills.split(",").map(s => s.trim()),
    }

    if (profile) {
      await api.put("/freelancers/me", payload)
      alert("อัปเดตโปรไฟล์แล้ว")
    } else {
      await api.post("/freelancers", payload)
      alert("สร้างโปรไฟล์สำเร็จ")
    }
  }

  const toggleAvailable = async () => {
    const res = await api.patch("/freelancers/me/status")
    setProfile(res.data)
  }

  const toggleActive = async () => {
    const res = await api.patch("/freelancers/me/active")
    setProfile(res.data)
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-6">
        {profile ? "แก้ไขโปรไฟล์ฟรีแลนซ์" : "สมัครเป็นฟรีแลนซ์"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="input" placeholder="ตำแหน่งงาน" value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })} />

        <textarea className="input" placeholder="แนะนำตัว"
          value={form.bio}
          onChange={e => setForm({ ...form, bio: e.target.value })} />

        <input className="input" placeholder="ทักษะ (React, Node)"
          value={form.skills}
          onChange={e => setForm({ ...form, skills: e.target.value })} />

        <input className="input" placeholder="เรทต่อชั่วโมง"
          value={form.rate}
          onChange={e => setForm({ ...form, rate: e.target.value })} />

        <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">
          บันทึก
        </button>
      </form>

      {profile && (
        <div className="mt-6 flex gap-3">
          <button
            onClick={toggleAvailable}
            className="flex-1 bg-yellow-500 text-white py-2 rounded-xl"
          >
            {profile.available ? "ปิดรับงาน" : "เปิดรับงาน"}
          </button>

          <button
            onClick={toggleActive}
            className="flex-1 bg-red-500 text-white py-2 rounded-xl"
          >
            {profile.isActive ? "ปิดโปรไฟล์" : "เปิดโปรไฟล์"}
          </button>
        </div>
      )}
    </div>
  )
}

export default FreelancerProfileForm
