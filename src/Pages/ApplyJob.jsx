import { useState, useEffect } from "react"
import { ArrowLeft, Upload, FileText, DollarSign, Calendar, CheckCircle, X, AlertCircle } from "lucide-react"
import { Link, useParams, useNavigate } from "react-router-dom"
import api from "../api/axios"

const ApplyJob = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    coverLetter: "",
    proposedPrice: "",
    startDate: "",
    portfolio: "",
    additionalInfo: "",
    resume: null,
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [jobData, setJobData] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // โหลด job detail
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`)
        setJobData(res.data)
      } catch (err) {
        setError(err.response?.data?.message || "ไม่พบงานนี้")
      } finally {
        setLoading(false)
      }
    }

    fetchJob()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, resume: "ไฟล์ต้องมีขนาดไม่เกิน 5MB" }))
        return
      }
      setFormData((prev) => ({ ...prev, resume: file }))
      if (errors.resume) {
        setErrors((prev) => ({ ...prev, resume: "" }))
      }
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.coverLetter.trim()) {
      newErrors.coverLetter = "กรุณากรอกจดหมายแนะนำตัว"
    } else if (formData.coverLetter.length < 50) {
      newErrors.coverLetter = "จดหมายแนะนำตัวต้องมีอย่างน้อย 50 ตัวอักษร"
    }

    if (!formData.proposedPrice.trim()) {
      newErrors.proposedPrice = "กรุณากรอกข้อเสนอราคา"
    }

    if (!formData.startDate) {
      newErrors.startDate = "กรุณาเลือกวันที่พร้อมเริ่มงาน"
    }

    if (!formData.resume) {
      newErrors.resume = "กรุณาอัปโหลดไฟล์ Resume/CV"
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setIsSubmitting(true)

    try {
      const form = new FormData()
      Object.entries(formData).forEach(([k, v]) => {
        if (v) form.append(k, v)
      })

      await api.post(`/jobs/${id}/apply`, form)

      setShowSuccess(true)
      setTimeout(() => navigate(`/job/${id}`), 2000)
    } catch (err) {
      alert(err.response?.data?.message || "สมัครงานไม่สำเร็จ")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return <div className="text-center py-24 text-slate-500">กำลังโหลดข้อมูล...</div>
  }

  if (error) {
    return <div className="text-center py-24 text-red-600 font-semibold">{error}</div>
  }

  if (!jobData) return null

  return (
    <div className="flex flex-1 bg-slate-50">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link to={`/job/${id}`} className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline mb-6">
          <ArrowLeft size={18} /> กลับไปหน้ารายละเอียดงาน
        </Link>

        {/* Success Modal */}
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">ส่งใบสมัครสำเร็จ!</h3>
              <p className="text-slate-500 mb-6">ใบสมัครของคุณถูกส่งเรียบร้อยแล้ว เราจะติดต่อกลับโดยเร็วที่สุด</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Application Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <h1 className="text-3xl font-extrabold text-slate-800 mb-2">สมัครงาน</h1>
              <p className="text-slate-600">
                กรอกข้อมูลเพื่อสมัครงาน <span className="font-semibold">{jobData.title}</span>
              </p>
            </div>

            {/* Application Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Cover Letter */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8">
                <label className="block text-lg font-bold text-slate-800 mb-3">
                  จดหมายแนะนำตัว <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows={8}
                  placeholder="เขียนแนะนำตัวและบอกเหตุผลที่คุณเหมาะสมกับงานนี้..."
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none ${errors.coverLetter ? "border-red-300 focus:border-red-500 bg-red-50/30" : "border-gray-200 focus:border-indigo-500"}`}
                />
                <div className="flex items-center justify-between mt-2">
                  {errors.coverLetter ? (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle size={14} />
                      {errors.coverLetter}
                    </p>
                  ) : (
                    <p className="text-slate-400 text-sm">{formData.coverLetter.length} ตัวอักษร</p>
                  )}
                  <p className="text-slate-400 text-sm">ขั้นต่ำ 50 ตัวอักษร</p>
                </div>
              </div>

              {/* Proposed Price & Start Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-gray-100 p-8">
                  <label className="block text-lg font-bold text-slate-800 mb-3">
                    <DollarSign className="inline-block mr-2" size={20} />
                    ข้อเสนอราคา <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="proposedPrice"
                    value={formData.proposedPrice}
                    onChange={handleChange}
                    placeholder="฿35,000 หรือ ฿2,500/วัน"
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.proposedPrice ? "border-red-300 focus:border-red-500 bg-red-50/30" : "border-gray-200 focus:border-indigo-500"}`}
                  />
                  {errors.proposedPrice && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {errors.proposedPrice}
                    </p>
                  )}
                  <p className="text-slate-400 text-sm mt-2">ราคาที่เสนอ: {jobData.salary}</p>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 p-8">
                  <label className="block text-lg font-bold text-slate-800 mb-3">
                    <Calendar className="inline-block mr-2" size={20} />
                    วันที่พร้อมเริ่มงาน <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${errors.startDate ? "border-red-300 focus:border-red-500 bg-red-50/30" : "border-gray-200 focus:border-indigo-500"}`}
                  />
                  {errors.startDate && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <AlertCircle size={14} />
                      {errors.startDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Portfolio/Work Samples */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8">
                <label className="block text-lg font-bold text-slate-800 mb-3">Portfolio / ผลงานที่ผ่านมา</label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleChange}
                  placeholder="https://yourportfolio.com หรือ https://github.com/username"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                />
                <p className="text-slate-400 text-sm mt-2">ลิงก์ไปยัง Portfolio, GitHub, Behance หรือผลงานอื่นๆ</p>
              </div>

              {/* Upload Resume/CV */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8">
                <label className="block text-lg font-bold text-slate-800 mb-3">
                  <FileText className="inline-block mr-2" size={20} />
                  อัปโหลด Resume/CV <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input type="file" id="resume" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
                  <label
                    htmlFor="resume"
                    className={`flex items-center justify-center gap-3 px-6 py-4 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                      errors.resume ? "border-red-300 bg-red-50/30" : formData.resume ? "border-green-300 bg-green-50/30" : "border-gray-300 hover:border-indigo-400 hover:bg-indigo-50/30"
                    }`}
                  >
                    <Upload size={20} className={formData.resume ? "text-green-600" : "text-slate-400"} />
                    <span className={formData.resume ? "text-green-700 font-semibold" : "text-slate-600"}>{formData.resume ? formData.resume.name : "คลิกเพื่ออัปโหลดไฟล์ (PDF, DOC, DOCX)"}</span>
                  </label>
                </div>
                {errors.resume && (
                  <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                    <AlertCircle size={14} />
                    {errors.resume}
                  </p>
                )}
                <p className="text-slate-400 text-sm mt-2">ขนาดไฟล์ไม่เกิน 5MB</p>
              </div>

              {/* Additional Information */}
              <div className="bg-white rounded-3xl border border-gray-100 p-8">
                <label className="block text-lg font-bold text-slate-800 mb-3">ข้อมูลเพิ่มเติม</label>
                <textarea
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  rows={4}
                  placeholder="ข้อมูลเพิ่มเติมที่ต้องการแจ้งให้ทราบ..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4">
                <button type="submit" disabled={isSubmitting} className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      กำลังส่ง...
                    </>
                  ) : (
                    "ส่งใบสมัคร"
                  )}
                </button>
                <Link to={`/job/${id}`} className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center justify-center">
                  ยกเลิก
                </Link>
              </div>
            </form>
          </div>

          {/* Right: Job Summary */}
          <aside className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h3 className="font-bold text-slate-800 mb-4 text-lg">สรุปงาน</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">ตำแหน่ง</p>
                  <p className="font-semibold text-slate-800">{jobData.title}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">บริษัท</p>
                  <p className="font-semibold text-slate-800">{jobData.company}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">ประเภท</p>
                  <p className="font-semibold text-slate-800">{jobData.type}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">สถานที่</p>
                  <p className="font-semibold text-slate-800">{jobData.location}</p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-sm text-slate-500 mb-1">ราคาที่เสนอ</p>
                  <p className="text-xl font-extrabold text-indigo-600">{jobData.rate}</p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 rounded-3xl border border-indigo-100 p-6">
              <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                <AlertCircle size={18} />
                คำแนะนำ
              </h4>
              <ul className="space-y-2 text-sm text-indigo-800">
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span>เขียนจดหมายแนะนำตัวให้ชัดเจนและตรงประเด็น</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span>แนบ Portfolio หรือผลงานที่เกี่ยวข้อง</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span>ตรวจสอบข้อมูลก่อนส่งใบสมัคร</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default ApplyJob
