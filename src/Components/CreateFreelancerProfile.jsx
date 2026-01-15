import { useState } from "react"
import { X } from "lucide-react"
import api from "../api/axios"

const CreateFreelancerProfileModal = ({ onClose, onSuccess }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [rate, setRate] = useState("")
  const [banners, setBanners] = useState([])

  const handleBannerChange = (e) => {
    const files = Array.from(e.target.files)

    if (files.length + banners.length > 5) {
      alert("อัปโหลดได้สูงสุด 5 รูป")
      return
    }

    const previews = files.map(file => URL.createObjectURL(file))
    setBanners([...banners, ...previews])
  }

  const removeBanner = (index) => {
    setBanners(banners.filter((_, i) => i !== index))
  }

  const submit = async () => {
    if (!title || !description || !category || !rate) {
      alert("กรุณากรอกข้อมูลให้ครบ")
      return
    }

    try {
      await api.post("/freelancers/profile", {
        title,
        description,
        Category: category,   // ต้องตรงกับ backend
        rate,
        banner: banners
      })

      onSuccess()
      onClose()
    } catch (err) {
      alert(err.response?.data?.message || "สร้างโปรไฟล์ไม่สำเร็จ")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-xl p-6 relative">

        <button onClick={onClose} className="absolute top-4 right-4">
          <X />
        </button>

        <h2 className="text-xl font-bold mb-4">สร้างโปรไฟล์ฟรีแลนซ์</h2>

        <div className="space-y-4">

          {/* Title */}
          <input
            className="w-full border p-2 rounded-lg"
            placeholder="หัวข้อโปรไฟล์"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          {/* Description */}
          <textarea
            rows={4}
            className="w-full border p-2 rounded-lg"
            placeholder="รายละเอียดงาน"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border p-2 rounded-lg bg-white"
          >
            <option value="">หมวดหมู่งาน</option>
            <option value="Full Stack Developer">Full Stack Developer</option>
            <option value="Frontend Specialist">Frontend Specialist</option>
            <option value="Mobile Developer">Mobile Developer</option>
            <option value="DevOps & Cloud">DevOps & Cloud</option>
            <option value="UI/UX Designer">UI/UX Designer</option>
          </select>

          {/* Rate */}
          <input
            type="number"
            className="w-full border p-2 rounded-lg"
            placeholder="ราคาเริ่มต้น"
            value={rate}
            onChange={e => setRate(e.target.value)}
          />

          {/* Banner Upload */}
<div>
  <p className="font-medium mb-2">แบนเนอร์ (16:9 สูงสุด 5 รูป)</p>

  <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-400 rounded-xl p-6 cursor-pointer hover:bg-indigo-50 transition text-center">
    <p className="text-indigo-600 font-semibold">คลิกเพื่ออัปโหลดรูป</p>
    <p className="text-sm text-gray-500 mt-1">หรือเลือกได้หลายรูปพร้อมกัน</p>
    <input
      type="file"
      accept="image/*"
      multiple
      className="hidden"
      onChange={handleBannerChange}
    />
  </label>

  <div className="grid grid-cols-3 gap-2 mt-4">
    {banners.map((img, i) => (
      <div key={i} className="relative group">
        <img
          src={img}
          className="aspect-video object-cover rounded-lg border"
        />
        <button
          onClick={() => removeBanner(i)}
          className="absolute top-1 right-1 bg-black/60 text-white rounded-full px-2 opacity-0 group-hover:opacity-100 transition"
        >
          ×
        </button>
      </div>
    ))}
  </div>
</div>


          {/* Submit */}
          <button
            onClick={submit}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold"
          >
            สร้างโปรไฟล์
          </button>

        </div>
      </div>
    </div>
  )
}

export default CreateFreelancerProfileModal
