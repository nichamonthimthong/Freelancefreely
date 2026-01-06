import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, User, Mail, Phone, MapPin, Calendar, Briefcase, Edit2, Save, X, Award, FileText, Globe } from "lucide-react"
import { userApi } from "../../api/user.api"

const inputBase = "w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState(null)
  const [originalData, setOriginalData] = useState(null)

  const stats = [
    { label: "งานที่สมัคร", value: "12", icon: Briefcase },
    { label: "งานที่เสร็จ", value: "8", icon: Award },
    { label: "คะแนน", value: "4.9", icon: Star },
  ]

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await userApi.getUserById("0")
        const data = {
          ...res.data,
          joinDate: new Date(res.data.created_at).toLocaleDateString("th-TH", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
        }
        setProfileData(data)
        setOriginalData(data)
      } catch (err) {
        console.error("Fetch profile failed:", err)
      }
    }
    fetchProfile()
  }, [])

  if (!profileData) return null

  const handleSave = async () => {
    try {
      const res = await userApi.updateUser(profileData)
      setProfileData(res.data)
      setOriginalData(res.data)
      setIsEditing(false)
    } catch (err) {
      console.error("Update failed:", err)
    }
  }

  const handleCancel = () => {
    setProfileData(originalData)
    setIsEditing(false)
  }

  const formatPhone = (value = "") => {
    const digits = value.replace(/\D/g, "").slice(0, 10)

    if (digits.length <= 3) return digits
    if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
  }

  return (
    <div className="flex flex-1 min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-4 py-12 w-full">
        <Link to="/" className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline mb-6">
          <ArrowLeft size={18} /> กลับไปหน้าหลัก
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm text-center">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 rounded-full bg-indigo-500 flex items-center justify-center text-white text-4xl font-bold">{profileData.profilePicture ? <img src={profileData.profilePicture} alt="profile" className="w-full h-full rounded-full object-cover" /> : profileData.name?.[0]}</div>

                {isEditing && (
                  <label className="absolute bottom-1 right-1 bg-white p-2 rounded-full shadow cursor-pointer">
                    <Edit2 size={14} className="text-indigo-600" />
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0]
                        if (!file) return
                        const preview = URL.createObjectURL(file)
                        setProfileData({ ...profileData, profilePicture: preview })
                      }}
                    />
                  </label>
                )}
              </div>

              <div className="min-h-[32px]">{isEditing ? <input className={inputBase + " text-xl font-bold text-center"} value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} /> : <h1 className="text-xl font-bold">{profileData.name}</h1>}</div>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold mb-4">สถิติ</h3>
              <div className="space-y-3">
                {stats.map((s, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-slate-600">
                      <s.icon size={18} className="text-indigo-600" />
                      {s.label}
                    </div>
                    <span className="font-bold">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="bg-white rounded-3xl p-6 shadow-sm flex justify-between items-center">
              <h2 className="text-xl font-bold">ข้อมูลโปรไฟล์</h2>
              {isEditing ? (
                <div className="flex gap-2">
                  <button onClick={handleSave} className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg flex items-center gap-1">
                    <Save size={14} /> บันทึก
                  </button>
                  <button onClick={handleCancel} className="px-3 py-1.5 text-sm bg-slate-200 rounded-lg flex items-center gap-1">
                    <X size={14} /> ยกเลิก
                  </button>
                </div>
              ) : (
                <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg flex items-center gap-1">
                  <Edit2 size={14} /> แก้ไข
                </button>
              )}
            </div>

            {/* Contact */}
            <Section title="ข้อมูลติดต่อ">
              <Field icon={Mail} label="อีเมล">
                <p>{profileData.email}</p>
              </Field>

              <Field icon={Phone} label="โทรศัพท์">
                {isEditing ? (
                  <input
                    className={inputBase}
                    inputMode="numeric"
                    placeholder="0XX-XXX-XXXX"
                    value={profileData.phone || ""}
                    onChange={(e) => {
                      const formatted = formatPhone(e.target.value)
                      setProfileData({
                        ...profileData,
                        phone: formatted,
                      })
                    }}
                  />
                ) : (
                  <p>{profileData.phone || "-"}</p>
                )}
              </Field>

              <Field icon={MapPin} label="ที่อยู่">
                {isEditing ? <input className={inputBase} value={profileData.address || ""} onChange={(e) => setProfileData({ ...profileData, address: e.target.value })} /> : <p>{profileData.address}</p>}
              </Field>

              <Field icon={Globe} label="เว็บไซต์">
                {isEditing ? (
                  <input className={inputBase} value={profileData.website || ""} onChange={(e) => setProfileData({ ...profileData, website: e.target.value })} />
                ) : (
                  <a href={profileData.website} className="text-indigo-600 hover:underline" target="_blank" rel="noreferrer">
                    {profileData.website}
                  </a>
                )}
              </Field>
            </Section>

            {/* Bio */}
            <Section title="เกี่ยวกับฉัน" icon={FileText}>
              {isEditing ? <textarea rows={4} className={inputBase} value={profileData.bio || ""} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })} /> : <p className="text-slate-600">{profileData.bio}</p>}
            </Section>

            {/* Skills */}
            <Section title="ทักษะ">
              {isEditing ? (
                <input
                  className={inputBase}
                  value={(profileData.skills || []).join(", ")}
                  onChange={(e) =>
                    setProfileData({
                      ...profileData,
                      skills: e.target.value.split(",").map((s) => s.trim()),
                    })
                  }
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {(profileData.skills || []).map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </Section>

            {/* Extra */}
            <Section title="ข้อมูลเพิ่มเติม">
              <div className="grid grid-cols-2 gap-6">
                <Info icon={Calendar} label="วันที่เข้าร่วม" value={profileData.joinDate} />
                <Info icon={Briefcase} label="ประสบการณ์" value={profileData.experience} />
              </div>
            </Section>
          </div>
        </div>
      </main>
    </div>
  )
}

/* helpers */
const Section = ({ title, icon: Icon, children }) => (
  <div className="bg-white rounded-3xl p-8 shadow-sm">
    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
      {Icon && <Icon size={18} />} {title}
    </h3>
    <div className="space-y-6">{children}</div>
  </div>
)

const Field = ({ icon: Icon, label, children }) => (
  <div className="flex gap-4">
    <Icon size={18} className="text-indigo-600 mt-1" />
    <div className="flex-1">
      <p className="text-sm text-slate-500 mb-1">{label}</p>
      {children}
    </div>
  </div>
)

const Info = ({ icon: Icon, label, value }) => (
  <div className="flex gap-4">
    <Icon size={18} className="text-indigo-600 mt-1" />
    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="font-medium">{value || "-"}</p>
    </div>
  </div>
)

const Star = ({ size, className }) => (
  <svg width={size} height={size} className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

export default Profile
