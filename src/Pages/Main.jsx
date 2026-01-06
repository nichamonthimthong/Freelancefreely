import React, { useEffect, useState } from "react"
import { Search, MapPin, User, Filter, DollarSign, Clock, ChevronDown, Star, Menu, X, Award, Briefcase } from "lucide-react"
import api from "../api/axios"
import { useNavigate } from "react-router-dom"

// --- Mock Data ---
const freelancerCategories = [
  { name: "Full Stack Developer", count: 120 },
  { name: "Frontend Specialist", count: 85 },
  { name: "Backend Engineer", count: 64 },
  { name: "Mobile Developer", count: 42 },
  { name: "DevOps & Cloud", count: 28 },
  { name: "UI/UX Designer", count: 56 },
]

// --- Components ---

const FreelancerCard = ({ freelancer }) => {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/job/${freelancer.id}`)}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100
                    hover:shadow-2xl hover:shadow-indigo-100/60
                    transition-all cursor-pointer group"
    >
      {/* Banner */}
      <div className="relative h-44 overflow-hidden rounded-t-3xl">
        <img src={freelancer.banner} alt={freelancer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

        {freelancer.available && <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">พร้อมทำงาน</div>}
      </div>

      {/* Content */}
      <div className="-mt-8 relative z-10">
        <div
          className="
          bg-white
          rounded-t-[28px]
          px-5 pt-4 pb-2
          border-t border-gray-100
          shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.15)]
        "
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white flex items-center justify-center text-lg font-bold">{freelancer.avatar}</div>

            <div className="flex-1">
              <h3 className="font-medium text-lg text-slate-800">{freelancer.name}</h3>
              <p className="text-sm text-slate-500">{freelancer.title}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-1">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span>{freelancer.rating}</span>
            </div>

            <div className="flex items-center gap-1">
              <Award size={14} />
              <span>{freelancer.completedJobs} งาน</span>
            </div>

            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{freelancer.experience}</span>
            </div>
          </div>

          {/* Rate */}
          <div className="flex justify-end mt-8">
            <div className="flex items-center gap-2 text-indigo-600 text-sm font-medium">
              <span className=" text-slate-500 ">เริ่มต้น:</span>
              <span>{freelancer.rate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const FilterSection = ({ selectedCategories, selectedLocations, onCategoryChange, onLocationChange, onClearFilters, onApplyFilters }) => {
  const locations = ["กรุงเทพมหานคร", "เชียงใหม่", "ชลบุรี", "Remote"]

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sticky top-24 transform translate-y-0 ">
      <div className="flex items-center justify-between mb-6 border-b pb-4">
        <h3 className="font-bold text-2xl text-slate-800 flex items-center gap-2">
          <Filter size={20} className="text-indigo-600" /> ตัวกรอง
        </h3>
        <button onClick={onClearFilters} className="text-sm text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
          ล้างค่า
        </button>
      </div>

      {/* Categories */}
      <div className="mb-8">
        <h4 className="text-base font-semibold text-slate-900 mb-4">ทักษะ/ความเชี่ยวชาญ</h4>
        <ul className="space-y-3">
          {freelancerCategories.map((cat, idx) => (
            <li key={idx} className="flex items-center justify-between group cursor-pointer">
              <label className="flex items-center gap-3 w-full cursor-pointer">
                <input type="checkbox" checked={selectedCategories.includes(cat.name)} onChange={() => onCategoryChange(cat.name)} className="w-5 h-5 rounded-md border-gray-300 text-indigo-600 focus:ring-indigo-500 transition-shadow shadow-sm checked:shadow-indigo-300" />
                <span className="text-slate-700 text-sm group-hover:text-indigo-600 transition-colors font-medium">{cat.name}</span>
              </label>
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full font-semibold">{cat.count}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Location */}
      <div>
        <h4 className="text-base font-semibold text-slate-900 mb-4">สถานที่</h4>
        <div className="space-y-3">
          {locations.map((location, idx) => (
            <label key={idx} className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" checked={selectedLocations.includes(location)} onChange={() => onLocationChange(location)} className="w-5 h-5 rounded-md border-gray-300 text-indigo-600 focus:ring-indigo-500 transition-shadow shadow-sm checked:shadow-indigo-300" />
              <span className="text-slate-700 text-sm group-hover:text-indigo-600 font-medium">{location}</span>
            </label>
          ))}
        </div>
      </div>

      <button onClick={onApplyFilters} className="w-full mt-8 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-3 rounded-xl font-bold hover:from-indigo-700 hover:to-cyan-600 transition-all shadow-lg shadow-indigo-500/40 transform hover:scale-[1.01]">
        ใช้ตัวกรอง
      </button>
    </div>
  )
}

const HeroSection = () => (
  <div className="bg-slate-950 text-white relative overflow-hidden border-b border-indigo-900/50">
    {/* Background Mesh/Gradient Effect */}
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(ellipse at center, #1E3A8A 0%, transparent 80%)" }}></div>
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/60 to-transparent pointer-events-none"></div>
    <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 relative z-10 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
        หา <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">ฟรีแลนซ์</span>
        <br />
        ที่ใช่สำหรับโปรเจกต์ของคุณ
      </h1>
      <p className="text-slate-300 text-lg mb-12 max-w-3xl mx-auto">ค้นหาฟรีแลนซ์ที่มีทักษะและประสบการณ์ตรงกับความต้องการของคุณ เลือกจากผู้เชี่ยวชาญมากมายที่พร้อมทำงาน</p>

      {/* Search Bar */}
      <div className="bg-white p-3 rounded-full shadow-2xl shadow-indigo-900/50 max-w-3xl mx-auto flex items-center border-2 border-transparent focus-within:border-indigo-500 transition-all">
        <div className="pl-5 text-slate-400">
          <Search size={22} />
        </div>
        <input type="text" placeholder="ค้นหาฟรีแลนซ์, ทักษะ (เช่น React, Node.js, UI/UX)..." className="flex-grow p-3 text-slate-800 focus:outline-none bg-transparent placeholder-slate-400 text-base w-full" />
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-bold transition-all shadow-md shadow-indigo-500/50 transform hover:scale-[1.01]">ค้นหา</button>
      </div>

      {/* Popular Skills */}
      <div className="mt-8 flex items-center gap-3 justify-center flex-wrap text-sm">
        <span className="text-slate-400 font-medium">ทักษะยอดนิยม:</span>
        {["React", "Node.js", "UI/UX", "Python", "AWS", "Figma"].map((skill) => (
          <span key={skill} className="px-4 py-1.5 rounded-full bg-slate-800 text-slate-300 hover:bg-indigo-500/20 hover:text-indigo-300 cursor-pointer transition-colors border border-slate-700 font-medium hover:border-indigo-500">
            {skill}
          </span>
        ))}
      </div>
    </div>
  </div>
)

// --- Main Page ---

const Main = () => {
  // State for Mobile Filter visibility
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  // State for filters
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedLocations, setSelectedLocations] = useState([])
  const [filteredFreelancers, setFilteredFreelancers] = useState([])
  const [isFilterApplied, setIsFilterApplied] = useState(false)

  const [freelancers, setFreelancers] = useState([])

  useEffect(() => {
    const fetchFreelancers = async () => {
      try {
        const res = await api.get("/users/freelancers")

        const mapped = res.data.map((u) => ({
          id: u._id,
          name: u.name,
          firstName: u.firstName,
          lastName: u.lastName,
          title: u.experience || "Freelancer",
          rate: u.rate ? `฿${u.rate}/ชม.` : "3,500 บ.",
          experience: u.experience || "-",
          location: u.address || "Remote",
          skills: u.skills || [],
          rating: 4.8,
          completedJobs: 0,
          available: true,
          avatar: `${u.firstName?.[0] ?? ""}${u.lastName?.[0] ?? ""}`,
          banner: u.banner?.[0] || "/src/assets/image/default-banner.png",
        }))

        setFreelancers(mapped)
        setFilteredFreelancers(mapped)
      } catch (err) {
        console.error(err)
      }
    }

    fetchFreelancers()
  }, [])

  // Handle category checkbox change
  const handleCategoryChange = (categoryName) => {
    setSelectedCategories((prev) => (prev.includes(categoryName) ? prev.filter((cat) => cat !== categoryName) : [...prev, categoryName]))
  }

  // Handle location checkbox change
  const handleLocationChange = (location) => {
    setSelectedLocations((prev) => (prev.includes(location) ? prev.filter((loc) => loc !== location) : [...prev, location]))
  }

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedCategories([])
    setSelectedLocations([])
    setFilteredFreelancers(freelancers)
    setIsFilterApplied(false)
  }

  // Apply filters
  const handleApplyFilters = () => {
    let filtered = [...freelancers]

    // Filter by location
    if (selectedLocations.length > 0) {
      filtered = filtered.filter((freelancer) => selectedLocations.includes(freelancer.location))
    }

    // Filter by categories (based on skills)
    if (selectedCategories.length > 0) {
      const categorySkillMap = {
        "Full Stack Developer": ["React", "Node.js", "TypeScript"],
        "Frontend Specialist": ["React", "Vue.js", "Next.js"],
        "Backend Engineer": ["Node.js", "Python", "PostgreSQL"],
        "Mobile Developer": ["React Native", "Flutter", "iOS"],
        "DevOps & Cloud": ["AWS", "Docker", "Kubernetes"],
        "UI/UX Designer": ["Figma", "Adobe XD", "Prototyping"],
      }

      filtered = filtered.filter((freelancer) => {
        const freelancerSkills = freelancer.skills.map((skill) => skill.toLowerCase())
        return selectedCategories.some((category) => {
          const categorySkills = categorySkillMap[category] || []
          return categorySkills.some((skill) => freelancerSkills.includes(skill.toLowerCase()))
        })
      })
    }

    setFilteredFreelancers(filtered)
    setIsFilterApplied(true)
    setIsMobileFilterOpen(false)
  }

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-slate-50 font-['Prompt',_sans-serif]">
      {/* Inject Font */}
      <style>
        {`
                @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700;800&display=swap');
                body { font-family: 'Prompt', sans-serif; }
                `}
      </style>

      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-14">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Desktop */}
          <aside className="lg:w-[300px] hidden lg:block flex-shrink-0 lg:pr-4">
            <FilterSection selectedCategories={selectedCategories} selectedLocations={selectedLocations} onCategoryChange={handleCategoryChange} onLocationChange={handleLocationChange} onClearFilters={handleClearFilters} onApplyFilters={handleApplyFilters} />
          </aside>

          {/* Mobile Filter Modal */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 bg-slate-900 bg-opacity-70 z-40 lg:hidden" onClick={() => setIsMobileFilterOpen(false)}>
              <div className="bg-white absolute left-0 top-0 h-full w-3/4 p-6 shadow-2xl overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-800">ตัวกรอง</h3>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200">
                    <X size={24} />
                  </button>
                </div>
                <FilterSection selectedCategories={selectedCategories} selectedLocations={selectedLocations} onCategoryChange={handleCategoryChange} onLocationChange={handleLocationChange} onClearFilters={handleClearFilters} onApplyFilters={handleApplyFilters} />
              </div>
            </div>
          )}

          {/* Main Content */}
          <section className="flex-grow">
            {/* Controls & Sorting */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-800">ฟรีแลนซ์ทั้งหมด</h2>
                <p className="text-slate-500 text-base mt-1">
                  {isFilterApplied ? (
                    <>
                      พบ <span className="font-bold text-indigo-600">{filteredFreelancers.length}</span> ฟรีแลนซ์ที่ตรงกับตัวกรอง
                    </>
                  ) : (
                    <>
                      พบ <span className="font-bold text-indigo-600">{filteredFreelancers.length}</span> ฟรีแลนซ์ที่พร้อมทำงาน
                    </>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* Mobile Filter Button */}
                <button onClick={() => setIsMobileFilterOpen(true)} className="lg:hidden flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-indigo-50 hover:border-indigo-300 transition-all shadow-sm">
                  <Filter size={16} className="text-indigo-600" /> ตัวกรอง
                </button>

                <div className="relative group flex-1 sm:flex-none">
                  <button className="w-full sm:w-48 flex items-center justify-between bg-white border border-gray-200 hover:border-indigo-300 px-4 py-2.5 rounded-xl text-slate-700 font-medium transition-colors shadow-sm">
                    <span>เรียงตาม: คะแนน</span>
                    <ChevronDown size={16} className="text-slate-400 ml-2" />
                  </button>
                </div>
              </div>
            </div>

            {/* Freelancer Grid */}
            {filteredFreelancers.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
                <User size={64} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-2">ไม่พบฟรีแลนซ์ที่ตรงกับตัวกรอง</h3>
                <p className="text-slate-500 mb-6">ลองเปลี่ยนตัวกรองหรือล้างค่าตัวกรองเพื่อดูฟรีแลนซ์ทั้งหมด</p>
                <button onClick={handleClearFilters} className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                  ล้างค่าตัวกรอง
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredFreelancers.map((freelancer) => (
                  <FreelancerCard key={freelancer.id} freelancer={freelancer} />
                ))}
              </div>
            )}

            {/* Pagination / Load More */}
            <div className="mt-12 text-center">
              <button className="px-10 py-3 bg-white border border-gray-200 text-slate-600 font-bold rounded-full hover:bg-indigo-600 hover:text-white transition-all shadow-lg hover:shadow-indigo-300/50 transform hover:scale-[1.01]">โหลดเพิ่มเติม</button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default Main
