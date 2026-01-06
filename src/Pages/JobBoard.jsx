import React, { useEffect, useState } from "react"
import { Search, MapPin, Briefcase, Filter, DollarSign, Clock, ChevronDown, Bell, Menu, X, Star, Zap } from "lucide-react"
import { Link } from "react-router-dom"

// --- Mock Data ---
const freelanceCategories = [
  { name: "Full Stack Developer", count: 120 },
  { name: "Frontend Specialist", count: 85 },
  { name: "Backend Engineer", count: 64 },
  { name: "Mobile Developer", count: 42 },
  { name: "DevOps & Cloud", count: 28 },
  { name: "UI/UX Designer", count: 56 },
]

// --- Components ---

const JobCard = ({ job }) => (
  <Link to={`/job/${job._id}`} className="block">
    <div className="group bg-white rounded-3xl border border-gray-100 p-6 hover:shadow-2xl hover:shadow-indigo-100/70 transition-all duration-300 cursor-pointer flex flex-col h-full relative overflow-hidden transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-indigo-400">
      {/* Urgent Badge */}
      {job.urgent && (
        <div className="absolute top-0 right-0 p-3 bg-gradient-to-br from-rose-500 to-red-600 text-white text-xs font-bold rounded-tr-3xl rounded-bl-xl shadow-lg flex items-center gap-1">
          <Zap size={14} className="animate-pulse" />
          URGENT
        </div>
      )}

      {/* Icon */}
      <div className="mb-4">
        <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-inner">
          <Briefcase size={24} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow">
        <h3 className="text-xl font-extrabold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">{job.title}</h3>

        <p className="text-slate-500 text-sm mb-4 flex items-center gap-1 font-medium">
          <Star size={14} className="text-yellow-400 fill-yellow-400" />
          {job.company}
        </p>

        <div className="bg-indigo-50/70 px-4 py-2.5 rounded-xl mb-4 font-bold text-lg border border-indigo-100 text-slate-900">
          <div className="flex items-center gap-2">
            <DollarSign size={20} className="text-indigo-600" />
            {job.rate}
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 font-semibold">
            <Clock size={14} />
            {job.type}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="pt-5 border-t border-gray-50 mt-auto">
        <div className="flex flex-wrap gap-2">
          {job.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full
              hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  </Link>
)

const FilterSection = ({ selectedCategories, selectedJobTypes, onCategoryChange, onJobTypeChange, onClearFilters, onApplyFilters }) => {
  const jobTypes = ["Fixed Price (เหมาโปรเจกต์)", "Hourly (รายชั่วโมง)", "Daily (รายวัน)", "Long-term (ระยะยาว)"]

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
        <h4 className="text-base font-semibold text-slate-900 mb-4">หมวดหมู่งาน</h4>
        <ul className="space-y-3">
          {freelanceCategories.map((cat, idx) => (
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

      {/* Job Type */}
      <div>
        <h4 className="text-base font-semibold text-slate-900 mb-4">รูปแบบการจ้าง</h4>
        <div className="space-y-3">
          {jobTypes.map((type, idx) => (
            <label key={idx} className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" checked={selectedJobTypes.includes(type)} onChange={() => onJobTypeChange(type)} className="w-5 h-5 rounded-md border-gray-300 text-indigo-600 focus:ring-indigo-500 transition-shadow shadow-sm checked:shadow-indigo-300" />
              <span className="text-slate-700 text-sm group-hover:text-indigo-600 font-medium">{type}</span>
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
  <div className=" bg-slate-950 text-white relative overflow-hidden border-b border-indigo-900/50">
    {/* Background Mesh/Gradient Effect */}
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(ellipse at center, #1E3A8A 0%, transparent 80%)" }}></div>
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/60 to-transparent pointer-events-none"></div>
    <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>

    <div className="mx-auto px-6 py-20 md:py-24 relative z-10 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
        ค้นหางาน <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Freelance & Tech</span>
        <br />
        ที่ใช่สำหรับคุณ
      </h1>
      <p className="text-slate-300 text-lg mb-12 max-w-3xl mx-auto">แหล่งรวมงานคุณภาพสำหรับนักพัฒนา โปรแกรมเมอร์ และสาย Tech โดยเฉพาะ ครบจบในที่เดียว พร้อมเรทค่าตอบแทนที่ชัดเจน</p>

      {/* Search Bar (Enhanced) */}
      <div className="bg-white p-3 rounded-full shadow-2xl shadow-indigo-900/50 max-w-3xl mx-auto flex items-center border-2 border-transparent focus-within:border-indigo-500 transition-all">
        <div className="pl-5 text-slate-400">
          <Search size={22} />
        </div>
        <input type="text" placeholder="ค้นหาตำแหน่ง, ทักษะ (เช่น React, Vue, DevOps)..." className="flex-grow p-3 text-slate-800 focus:outline-none bg-transparent placeholder-slate-400 text-base w-full" />
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-bold transition-all shadow-md shadow-indigo-500/50 transform hover:scale-[1.01]">ค้นหา</button>
      </div>

      {/* Popular Tags */}
      <div className="mt-8 flex items-center gap-3 justify-center flex-wrap text-sm">
        <span className="text-slate-400 font-medium">คำค้นยอดฮิต:</span>
        {["React", "Node.js", "Flutter", "UX/UI", "Python", "AWS"].map((tag) => (
          <span key={tag} className="px-4 py-1.5 rounded-full bg-slate-800 text-slate-300 hover:bg-indigo-500/20 hover:text-indigo-300 cursor-pointer transition-colors border border-slate-700 font-medium hover:border-indigo-500">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
)

// --- Main Page ---

const App = () => {
  // State for Mobile Filter visibility
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)

  // State for filters
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedJobTypes, setSelectedJobTypes] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [isFilterApplied, setIsFilterApplied] = useState(false)
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/jobs?status=open")
        const data = await res.json()
        setJobs(data);
        setFilteredJobs(data)
      } catch (err) {
        console.error("Failed to fetch jobs", err)
      } finally {
        //   setLoading(false);
      }
    }

    fetchJobs()
  }, [])

  // Map job types for filtering
  const jobTypeMap = {
    "Fixed Price (เหมาโปรเจกต์)": "Fixed Price",
    "Hourly (รายชั่วโมง)": "Hourly",
    "Daily (รายวัน)": "Daily",
    "Long-term (ระยะยาว)": "Part-time",
  }

  // Handle category checkbox change
  const handleCategoryChange = (categoryName) => {
    setSelectedCategories((prev) => (prev.includes(categoryName) ? prev.filter((cat) => cat !== categoryName) : [...prev, categoryName]))
  }

  // Handle job type checkbox change
  const handleJobTypeChange = (jobType) => {
    setSelectedJobTypes((prev) => (prev.includes(jobType) ? prev.filter((type) => type !== jobType) : [...prev, jobType]))
  }

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedCategories([])
    setSelectedJobTypes([])
    setFilteredJobs(jobs)
    setIsFilterApplied(false)
  }

  // Apply filters
  const handleApplyFilters = () => {
    let filtered = [...jobs]

    // Filter by job types
    if (selectedJobTypes.length > 0) {
      const mappedTypes = selectedJobTypes.map((type) => jobTypeMap[type])
      filtered = filtered.filter((job) => mappedTypes.includes(job.type))
    }

    // Filter by categories (based on tags)
    if (selectedCategories.length > 0) {
      // Map categories to tags (simplified mapping)
      const categoryTagMap = {
        "Full Stack Developer": ["React", "Node.js", "Next.js"],
        "Frontend Specialist": ["React", "Tailwind", "Next.js"],
        "Backend Engineer": ["Node.js", "MongoDB", "REST"],
        "Mobile Developer": ["React Native", "Flutter"],
        "DevOps & Cloud": ["AWS", "DevOps", "CI/CD"],
        "UI/UX Designer": ["Figma", "UI/UX"],
      }

      filtered = filtered.filter((job) => {
        const jobTags = job.tags.map((tag) => tag.toLowerCase())
        return selectedCategories.some((category) => {
          const categoryTags = categoryTagMap[category] || []
          return categoryTags.some((tag) => jobTags.includes(tag.toLowerCase()))
        })
      })
    }

    setFilteredJobs(filtered)
    setIsFilterApplied(true)
    setIsMobileFilterOpen(false) // Close mobile filter after applying
  }

  return (
    <div className="flex flex-1 flex-col min-h-screen bg-slate-50 font-['Prompt',_sans-serif]">
      {/* Inject Font */}
      <style>
        {`
                /* Tailwind CSS classes ensure Inter is usually the default, but we enforce Prompt */
                @import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700;800&display=swap');
                body { font-family: 'Prompt', sans-serif; }
                `}
      </style>


      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 py-14">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-[300px] hidden lg:block flex-shrink-0 lg:pr-4">
            <FilterSection selectedCategories={selectedCategories} selectedJobTypes={selectedJobTypes} onCategoryChange={handleCategoryChange} onJobTypeChange={handleJobTypeChange} onClearFilters={handleClearFilters} onApplyFilters={handleApplyFilters} />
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
                <FilterSection selectedCategories={selectedCategories} selectedJobTypes={selectedJobTypes} onCategoryChange={handleCategoryChange} onJobTypeChange={handleJobTypeChange} onClearFilters={handleClearFilters} onApplyFilters={handleApplyFilters} />
              </div>
            </div>
          )}

          {/* Main Content */}
          <section className="flex-grow">
            {/* Controls & Sorting */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-800">งานล่าสุด</h2>
                <p className="text-slate-500 text-base mt-1">
                  {isFilterApplied ? (
                    <>
                      พบ <span className="font-bold text-indigo-600">{filteredJobs.length}</span> งานที่ตรงกับตัวกรอง
                    </>
                  ) : (
                    <>
                      พบ <span className="font-bold text-indigo-600">{jobs.length}</span> งานที่คุณอาจสนใจ
                    </>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                {/* Mobile Filter Button (visible only on mobile) */}
                <button onClick={() => setIsMobileFilterOpen(true)} className="lg:hidden flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl text-slate-700 font-medium hover:bg-indigo-50 hover:border-indigo-300 transition-all shadow-sm">
                  <Filter size={16} className="text-indigo-600" /> ตัวกรอง
                </button>

                <div className="relative group flex-1 sm:flex-none">
                  <button className="w-full sm:w-48 flex items-center justify-between bg-white border border-gray-200 hover:border-indigo-300 px-4 py-2.5 rounded-xl text-slate-700 font-medium transition-colors shadow-sm">
                    <span>ใหม่ล่าสุด</span>
                    <ChevronDown size={16} className="text-slate-400 ml-2" />
                  </button>
                  {/* Dropdown Placeholder */}
                </div>
              </div>
            </div>

            {/* Job Grid */}
            {filteredJobs.length === 0 ? (
              <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
                <Filter size={64} className="text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-2">ไม่พบงานที่ตรงกับตัวกรอง</h3>
                <p className="text-slate-500 mb-6">ลองเปลี่ยนตัวกรองหรือล้างค่าตัวกรองเพื่อดูงานทั้งหมด</p>
                <button onClick={handleClearFilters} className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                  ล้างค่าตัวกรอง
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <JobCard key={job._id} job={job} />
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

export default App
