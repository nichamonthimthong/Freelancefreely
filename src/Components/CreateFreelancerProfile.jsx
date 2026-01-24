import { useState } from "react"
import { X } from "lucide-react"
import api from "../api/axios"
import Input from "../Components/Input"

const CreateFreelancerProfileModal = ({ onClose, onSuccess }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [rate, setRate] = useState("")
  const [banners, setBanners] = useState([])
  const [bannerFiles, setBannerFiles] = useState([])

  const handleBannerChange = async (e) => {
    const files = Array.from(e.target.files)

    if (files.length + bannerFiles.length > 5) {
      alert("อัปโหลดได้สูงสุด 5 รูป")
      return
    }
    for (let file of files) {
      if (file.size > 3 * 1024 * 1024) {
        alert(`ไฟล์ ${file.name} ขนาดเกิน 3MB`)
        return
      }
    }

    const resizedFiles = await Promise.all(files.map((file) => resizeImage(file)))

    setBannerFiles((prev) => [...prev, ...resizedFiles])

    const previews = resizedFiles.map((file) => URL.createObjectURL(file))
    setBanners((prev) => [...prev, ...previews])
  }

  const removeBanner = (index) => {
    setBanners(banners.filter((_, i) => i !== index))
    setBannerFiles(bannerFiles.filter((_, i) => i !== index))
  }

  const submit = async () => {
    if (!title || !description || !category || !rate) {
      alert("กรุณากรอกข้อมูลให้ครบ")
      return
    }

    try {
      const formData = new FormData()
      formData.append("title", title)
      formData.append("description", description)
      formData.append("category", category)
      formData.append("rate", rate)

      bannerFiles.forEach((file) => {
        formData.append("banners", file)
      })

      await api.post("/freelancers/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 30000,
      })
      onSuccess?.()
      onClose()
    } catch (err) {
      alert(err.response?.data?.message || "สร้างโปรไฟล์ไม่สำเร็จ")
    }
  }

  const resizeImage = (file, maxWidth = 1280, maxHeight = 720, quality = 0.8) => {
    return new Promise((resolve) => {
      const img = new Image()
      img.src = URL.createObjectURL(file)

      img.onload = () => {
        let { width, height } = img

        // คุมอัตราส่วน
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height)
          width = width * ratio
          height = height * ratio
        }

        const canvas = document.createElement("canvas")
        canvas.width = width
        canvas.height = height

        const ctx = canvas.getContext("2d")
        ctx.drawImage(img, 0, 0, width, height)

        canvas.toBlob(
          (blob) => {
            resolve(
              new File([blob], file.name, {
                type: "image/jpeg",
                lastModified: Date.now(),
              }),
            )
          },
          "image/jpeg",
          quality,
        )
      }
    })
  }

  return (
    <div className="fixed inset-0 bg-black/40 h-full flex items-center justify-center z-50 ">
      <div className="bg-white rounded-2xl w-full h-[85vh] max-w-xl p-6 m-4 relative">
        <button onClick={onClose} className="absolute top-4 right-4">
          <X />
        </button>

        <h2 className="text-xl font-bold mb-4">สร้างโปรไฟล์ฟรีแลนซ์</h2>

        <div className="space-y-4 overflow-y-auto h-[75vh] pb-2">
          <Input label="หัวข้อโปรไฟล์" placeholder="หัวข้อโปรไฟล์" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input as="textarea" label="รายละเอียดงาน" placeholder="รายละเอียดงาน" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              as="select"
              label="หมวดหมู่งาน"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={[
                { label: "Full Stack Developer", value: "Full Stack Developer" },
                { label: "Frontend Specialist", value: "Frontend Specialist" },
                { label: "Mobile Developer", value: "Mobile Developer" },
                { label: "DevOps & Cloud", value: "DevOps & Cloud" },
                { label: "UI/UX Designer", value: "UI/UX Designer" },
              ]}
            />
            <Input type="number" label="ราคาเริ่มต้น" placeholder="ราคาเริ่มต้น" value={rate} onChange={(e) => setRate(e.target.value)} />
          </div>
          <div>
            <p className="font-medium mb-2">แบนเนอร์ (16:9 สูงสุด 5 รูป)</p>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-400 rounded-xl p-6 cursor-pointer hover:bg-indigo-50 transition text-center">
              <p className="text-indigo-600 font-semibold">คลิกเพื่ออัปโหลดรูป</p>
              <p className="text-sm text-gray-500 mt-1">หรือเลือกได้หลายรูปพร้อมกัน</p>
              <input type="file" accept="image/*" multiple className="hidden" onChange={handleBannerChange} />
            </label>

            <div className="grid grid-cols-3 gap-2 mt-4">
              {banners.map((img, i) => (
                <div key={i} className="relative group">
                  <img src={img} className="aspect-video object-cover rounded-lg border" />
                  <button onClick={() => removeBanner(i)} className="absolute top-1 right-1 bg-black/60 text-white rounded-full px-2 opacity-0 group-hover:opacity-100 transition">
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button onClick={submit} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold">
            สร้างโปรไฟล์
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateFreelancerProfileModal
