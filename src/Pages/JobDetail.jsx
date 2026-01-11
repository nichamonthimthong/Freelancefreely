import { useState, useEffect } from "react"
import { DollarSign, MessageCircle, Heart, Circle } from "lucide-react"
import { Link, useNavigate, useParams } from "react-router-dom"
import api from "../api/axios"
import BackButton from "../Components/Button/BackButton"
import { ApplicantCard, ProfileCard, SectionCard } from "../Components/Card"
import { FormatDate, formatRelativeTime } from "../utils/Format"

const ApplyModal = ({ jobId, onClose, onSuccess }) => {
  const [message, setMessage] = useState("")
  // const [price, setPrice] = useState("")

  const submit = async () => {
    await api.post(`/jobs/${jobId}/apply`, { message })
    onSuccess()
    onClose()
  }
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="font-bold text-lg mb-4">เสนอเข้าทำงาน</h3>
        <textarea className="w-full border rounded-lg p-2 mb-3" placeholder="แนะนำตัว / แนวทางทำงาน" value={message} onChange={(e) => setMessage(e.target.value)} />
        {/* <input type="number" className="w-full border rounded-lg p-2 mb-4" placeholder="ราคาเสนอ" value={price} onChange={(e) => setPrice(e.target.value)} /> */}

        <div className="flex gap-3">
          <button onClick={submit} className="flex-1 bg-indigo-600 hover:bg-indigo-800 text-white py-2 rounded-lg">
            ส่งข้อเสนอ
          </button>
          <button onClick={onClose} className="flex-1 bg-gray-100 hover:bg-gray-300 rounded-lg">
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  )
}

const JobDetail = () => {
  const { id } = useParams()
  const [isFavorite, setIsFavorite] = useState(false)
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const [openApplyModal, setOpenApplyModal] = useState(false)

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs/${id}`)
      setJob(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchJob()
  }, [id])

  useEffect(() => {
    const savedFavorites = localStorage.getItem("favoriteJobs")
    if (savedFavorites) {
      const parsed = JSON.parse(savedFavorites)
      setIsFavorite(parsed.some((job) => job.id === id))
    }
  }, [id])

  const toggleFavorite = () => {
    const savedFavorites = localStorage.getItem("favoriteJobs")
    let favorites = savedFavorites ? JSON.parse(savedFavorites) : []
    if (isFavorite) {
      favorites = favorites.filter((job) => job.id !== id)
    } else {
      favorites.push({ id: job.id, title: job.title, company: job.company })
    }
    localStorage.setItem("favoriteJobs", JSON.stringify(favorites))
    setIsFavorite(!isFavorite)
  }

  if (loading) {
    return <div className="text-center py-24 text-slate-500">กำลังโหลดข้อมูล...</div>
  }
  if (error) {
    return <div className="text-center py-24 text-red-600 font-semibold">{error}</div>
  }
  if (!job) return null

  const fetchApplicants = () => {
    fetchJob()
  }

  const handleDeleteJob = async () => {
    if (!confirm("ต้องการลบประกาศนี้หรือไม่?")) return

    await api.delete(`/jobs/${id}`)
    alert("ลบประกาศเรียบร้อย")
    navigate("/jobboard")
  }

  const handleFinishJob = async () => {
    if (!confirm("ยืนยันจบงานนี้?")) return

    await api.post(`/jobs/${id}/finish`)
    fetchJob()
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-slate-50">
      <main className="px-4 sm:px-6 lg:px-8 py-12 mx-4 md:mx-25">
        <BackButton />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Job Content */}
          <section className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h1 className="text-2xl font-extrabold text-slate-800 mb-3">{job.title}</h1>
                  <div className="flex items-center gap-3 text-slate-500 text-sm">
                    <ProfileCard userId={job.createdBy} />
                    {/* <span className="flex items-center gap-1">
                      <Clock size={14} /> {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} /> {job.location}
                    </span> */}
                    <div className="flex flex-row gap-2">
                      <Circle className="text-amber-500" size={20} />
                      <p>{job.type}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button onClick={toggleFavorite} className={`p-2 rounded-full transition-colors ${isFavorite ? "bg-red-100 text-red-600 hover:bg-red-200" : "bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-red-500"}`} title={isFavorite ? "ลบออกจากรายการโปรด" : "เพิ่มเข้าไปในรายการโปรด"}>
                    <Heart size={20} className={isFavorite ? "fill-current" : ""} />
                  </button>
                  {/* <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-600 text-sm font-bold">URGENT</span> */}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-8 min-h-[300px] text-lg">
              <h2 className="font-bold text-slate-800 mb-4">รายละเอียดงาน</h2>
              <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-line">{job.description}</p>
            </div>

            {/* <div className="bg-white rounded-3xl border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4">ความรับผิดชอบ</h2>
              <ul className="space-y-3">
                {["ออกแบบและพัฒนา UI", "เขียนโค้ดด้วย React", "ปรับ Responsive", "ส่งงานตาม Timeline"].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle size={18} className="text-green-500 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div> */}
          </section>

          {/* Right: Sidebar */}
          <aside className="space-y-6">
            {/* <div className="bg-white rounded-3xl border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4">ทักษะที่ต้องการ</h2>
              <div className="flex flex-wrap gap-3">
                {job.tags?.map((skill) => (
                  <span key={skill} className="px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div> */}
            <SectionCard>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col text-black">
                  <text className="p-1">กำหนดส่งงาน</text>
                  <text className="px-1 text-gray-600">{FormatDate(job.endDate)}</text>
                  <text className="px-1 text-gray-600 text-sm">{formatRelativeTime(job.endDate)}</text>
                </div>
                <div className="flex flex-col ">
                  <text className="p-1">สิ้นสุดประกาศ</text>
                  <text className="px-1 text-gray-600">{FormatDate(job.endAt)}</text>
                  <text className="px-1 text-gray-600 text-sm">{formatRelativeTime(job.endAt)}</text>
                </div>
              </div>
              {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col text-black">
                  <text className="p-1">ส่งมอบงานภายใน</text>
                  <text className="p-1 text-gray-600">{job.endDate || '-'}</text>
                </div>
                <div className="flex flex-col ">
                  <text className="p-1">งบประมาณ</text>
                  <text className="p-1 text-gray-600">฿{job.rate || '-'}</text>
                </div>
              </div> */}
            </SectionCard>
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <DollarSign size={22} className="text-indigo-600" />
                <span className="text-2xl font-extrabold text-slate-800">{job.rate}</span>
              </div>
              {job.isOwner && (
                <div className="space-y-3">
                  {job.canAccept && (
                    <button onClick={handleDeleteJob} className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold">
                      ลบประกาศ
                    </button>
                  )}

                  {!job.canApply && !job.completed && (
                    <button onClick={handleFinishJob} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold">
                      จบงาน
                    </button>
                  )}
                </div>
              )}
              {job.canApply && !job.isOwner && !job.hasApplied && (
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setOpenApplyModal(true)} className="bg-indigo-600 text-white py-3 rounded-xl font-bold">
                    สนใจงานนี้
                  </button>
                  {openApplyModal && (
                    <ApplyModal
                      jobId={id}
                      onClose={() => {
                        setOpenApplyModal(false), fetchJob()
                      }}
                    />
                  )}
                  <Link to="/chat" className="bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                    <MessageCircle size={18} />
                    แชท
                  </Link>
                </div>
              )}
              {job.hasApplied && <div className="text-sm text-gray-500 text-center">คุณได้ส่งข้อเสนองานนี้แล้ว</div>}
              {job.completed && <div className="text-sm text-gray-500 text-center">completed</div>}
            </div>

            {/* Company Info
            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h3 className="font-bold text-slate-800 mb-4">ข้อมูลบริษัท</h3>
              <div className="flex items-center gap-3 mb-2">
                <Briefcase size={18} className="text-indigo-600" />
                <span className="font-semibold">{job.company}</span>
              </div>
              <p className="text-slate-600 text-sm">{job.companyInfo}</p>
            </div> */}
          </aside>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
          <section className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl border border-gray-100 p-8 min-h-[300px] text-lg">
              <h2 className="font-bold text-indigo-600 mb-4 ">ฟรีแลนซ์ที่สนใจ ทั้งหมด {job.applicants?.length || 0} คน</h2>
              <div className="border-1 border-gray-100 my-3">
                {job.applicants.map((a) => (
                  <ApplicantCard key={a._id} applicant={a} canAccept={job.canAccept} onAccept={fetchApplicants} jobId={id} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default JobDetail
