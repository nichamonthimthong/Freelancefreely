import React, { useState } from 'react';
import { 
  Search, MapPin, DollarSign, Clock, Filter, 
  Briefcase, Heart, ChevronDown, X, Globe, Star 
} from 'lucide-react';

// --- Mock Data: ข้อมูลสมมติ ---
const MOCK_JOBS = [
  {
    id: 1,
    title: "Senior React Developer (Remote)",
    company: "TechFlow Systems",
    budget: "45,000 - 80,000 THB",
    type: "Project-based",
    tags: ["React", "Redux", "Tailwind"],
    posted: "2 ชม. ที่แล้ว",
    location: "Remote",
    level: "Senior",
    proposals: "5-10 คน"
  },
  {
    id: 2,
    title: "ออกแบบ UX/UI สำหรับแอป Food Delivery",
    company: "Yummy Express",
    budget: "20,000 THB",
    type: "Fixed Price",
    tags: ["Figma", "Mobile Design"],
    posted: "5 ชม. ที่แล้ว",
    location: "Bangkok",
    level: "Intermediate",
    proposals: "20-50 คน"
  },
  {
    id: 3,
    title: "ตัดต่อวิดีโอ YouTube (Vlog Style)",
    company: "Creator Studio",
    budget: "2,000 - 5,000 THB",
    type: "Hourly",
    tags: ["Premiere Pro", "After Effects"],
    posted: "1 วันที่แล้ว",
    location: "Remote",
    level: "Entry",
    proposals: "10-20 คน"
  },
  {
    id: 4,
    title: "เขียนบทความ SEO สายการเงิน",
    company: "Money Guru",
    budget: "1,500 THB / บทความ",
    type: "Fixed Price",
    tags: ["Content Writing", "SEO", "Finance"],
    posted: "2 วันที่แล้ว",
    location: "Remote",
    level: "Expert",
    proposals: "น้อยกว่า 5 คน"
  }
];

// --- Components ย่อย ---

const Navbar = () => (
  <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-16 items-center">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <Briefcase className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 hidden sm:block">Work<span className="text-indigo-600">Fast</span></span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="ค้นหางาน..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          </div>
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User" 
            className="h-9 w-9 rounded-full border border-gray-200 bg-gray-50"
          />
        </div>
      </div>
    </div>
  </nav>
);

const FilterSection = ({ title, options, type = "checkbox" }) => (
  <div className="mb-6 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
    <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">{title}</h3>
    <div className="space-y-2">
      {options.map((opt, index) => (
        <label key={index} className="flex items-center gap-2 cursor-pointer group">
          <input 
            type={type} 
            name={title}
            className={`
              ${type === 'checkbox' ? 'rounded' : 'rounded-full'} 
              border-gray-300 text-indigo-600 focus:ring-indigo-500
            `} 
          />
          <span className="text-sm text-gray-600 group-hover:text-indigo-600 transition-colors">{opt}</span>
        </label>
      ))}
    </div>
  </div>
);

const JobCard = ({ job }) => (
  <div className="bg-white rounded-xl p-5 border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all duration-200 group relative">
    <div className="absolute top-5 right-5">
      <button className="text-gray-400 hover:text-red-500 transition-colors bg-white rounded-full p-1 hover:bg-red-50">
        <Heart size={20} />
      </button>
    </div>

    <div className="flex flex-col sm:flex-row gap-4 mb-4">
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 mb-1 cursor-pointer">
          {job.title}
        </h3>
        <div className="text-sm text-gray-500 mb-3 flex flex-wrap gap-2 items-center">
          <span className="font-medium text-gray-900">{job.type}</span>
          <span className="text-gray-300">•</span>
          <span>{job.level}</span>
          <span className="text-gray-300">•</span>
          <span>Est. Budget: {job.budget}</span>
        </div>
      </div>
    </div>

    {/* Tags */}
    <div className="flex flex-wrap gap-2 mb-4">
      {job.tags.map((tag) => (
        <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium hover:bg-gray-200 cursor-pointer">
          {tag}
        </span>
      ))}
    </div>

    {/* Footer Info */}
    <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3 mt-auto">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          {job.location === 'Remote' ? <Globe size={14} /> : <MapPin size={14} />}
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock size={14} />
          <span>{job.posted}</span>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <span>ข้อเสนอ: {job.proposals}</span>
      </div>
    </div>
  </div>
);

// --- Main Page Component ---
export default function JobSearchPage() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Content ของ Filter เพื่อใช้ซ้ำทั้ง Desktop และ Mobile
  const FilterContent = () => (
    <>
      <FilterSection 
        title="ประเภทงาน" 
        options={['Fixed Price (เหมาจ่าย)', 'Hourly (รายชั่วโมง)', 'Project-based']} 
      />
      <FilterSection 
        title="ระดับประสบการณ์" 
        options={['Entry Level', 'Intermediate', 'Expert']} 
      />
      <FilterSection 
        title="หมวดหมู่" 
        options={['Web Development', 'Mobile App', 'Design & Creative', 'Writing', 'Admin Support']} 
      />
      <div className="pt-4 border-t border-gray-100">
        <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">งบประมาณ</h3>
        <div className="flex items-center gap-2">
           <div className="relative w-full">
             <span className="absolute left-3 top-2 text-gray-400">฿</span>
             <input type="number" placeholder="Min" className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded text-sm bg-gray-50" />
           </div>
           <span>-</span>
           <div className="relative w-full">
             <span className="absolute left-3 top-2 text-gray-400">฿</span>
             <input type="number" placeholder="Max" className="w-full pl-6 pr-2 py-2 border border-gray-300 rounded text-sm bg-gray-50" />
           </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">ค้นหางานที่คุณชอบ</h1>
          <div className="flex items-center gap-3">
             <span className="text-sm text-gray-500 hidden sm:block">เรียงตาม:</span>
             <div className="relative">
               <select className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-4 pr-10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer">
                 <option>ล่าสุด (Newest)</option>
                 <option>ราคา (Highest Budget)</option>
                 <option>ยอดนิยม (Most Popular)</option>
               </select>
               <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-500 pointer-events-none" />
             </div>
             
             {/* Mobile Filter Button */}
             <button 
               onClick={() => setIsMobileFilterOpen(true)}
               className="lg:hidden flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50"
             >
               <Filter size={16} />
               ตัวกรอง
             </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Sidebar (Desktop Only) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter size={20} className="text-indigo-600" />
                <h2 className="font-bold text-lg text-gray-900">ตัวกรอง</h2>
              </div>
              <FilterContent />
            </div>
          </aside>

          {/* Mobile Filter Modal (Slide Over) */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              {/* Backdrop */}
              <div 
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={() => setIsMobileFilterOpen(false)}
              ></div>
              
              {/* Drawer Content */}
              <div className="absolute right-0 top-0 h-full w-4/5 max-w-sm bg-white shadow-xl p-6 overflow-y-auto transform transition-transform duration-300 ease-in-out">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">ตัวกรองค้นหา</h2>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                    <X size={24} />
                  </button>
                </div>
                <FilterContent />
                <div className="mt-8 pt-4 border-t border-gray-200">
                  <button 
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700"
                  >
                    ดูผลลัพธ์ (4 รายการ)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Feed Area */}
          <div className="flex-1">
            {/* Search Bar for Mobile (Optional position) */}
            <div className="block md:hidden mb-4 relative">
               <input 
                  type="text" 
                  placeholder="ค้นหางาน, สกิล..." 
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
            </div>

            {/* Jobs List */}
            <div className="space-y-4">
              {MOCK_JOBS.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center gap-2">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50">ก่อนหน้า</button>
              <button className="px-4 py-2 bg-indigo-600 border border-indigo-600 rounded-lg text-sm text-white">1</button>
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">2</button>
              <span className="px-2 py-2 text-gray-400">...</span>
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">ถัดไป</button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}