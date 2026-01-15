import { useState, useEffect } from "react"
import { ArrowLeft, MapPin, Clock, DollarSign, Briefcase, Star, CheckCircle, MessageCircle, Heart } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import BackButton from "../Components/BackButton"

const DetailFreelancer = () => {
  const { id } = useParams()
  // const [isFavorite, setIsFavorite] = useState(false);

  // // โหลดรายการโปรดจาก localStorage เมื่อ component mount
  // useEffect(() => {
  //   const savedFavorites = localStorage.getItem('favoriteJobs');
  //   if (savedFavorites) {
  //     const parsed = JSON.parse(savedFavorites);
  //     setIsFavorite(parsed.some(job => job.id === id));
  //   }
  // }, [id]);

  // // ฟังก์ชันสำหรับเพิ่ม/ลบรายการโปรด
  // const toggleFavorite = () => {
  //   const savedFavorites = localStorage.getItem('favoriteJobs');
  //   const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];

  //   const jobData = {
  //     id: id,
  //     title: "สร้าง Landing Page สำหรับ SaaS Product",
  //     company: "StartupX",
  //     budget: "฿30,000 – 45,000",
  //     location: "Remote",
  //     type: "Fixed Price"
  //   };

  //   let updatedFavorites;
  //   if (isFavorite) {
  //     // ลบออกจากรายการโปรด
  //     updatedFavorites = favorites.filter(job => job.id !== id);
  //     setIsFavorite(false);
  //   } else {
  //     // เพิ่มเข้าไปในรายการโปรด
  //     updatedFavorites = [...favorites, jobData];
  //     setIsFavorite(true);
  //   }

  //   localStorage.setItem('favoriteJobs', JSON.stringify(updatedFavorites));
  //   // Trigger custom event เพื่อให้ Navbar อัพเดทจำนวนรายการโปรด
  //   window.dispatchEvent(new Event('favoritesUpdated'));
  // };

  const images = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1",
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [openPreview, setOpenPreview] = useState(false)

  return (
    <div className="min-h-screen flex flex-1 bg-slate-50">
      <main className="px-4 sm:px-6 lg:px-8 pt-5 pb-12 mx-4 md:mx-25">
        <BackButton />

        {/* Image Banner */}
        <div className="bg-white rounded-3xl border border-gray-100 p-4 mb-8 lg:px-40">
          <div className="relative aspect-video overflow-hidden rounded-2xl group">
            <img src={images[currentIndex]} alt="banner" className="w-full h-full object-cover cursor-pointer" onClick={() => setOpenPreview(true)} />

            {/* Left */}
            <button onClick={() => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition">
              ‹
            </button>

            {/* Right */}
            <button onClick={() => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition">
              ›
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 mt-4 justify-center">
            {images.map((img, index) => (
              <button key={index} onClick={() => setCurrentIndex(index)} className={`w-20 h-12 rounded-lg overflow-hidden border-2 transition ${currentIndex === index ? "border-indigo-600" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        {openPreview && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center" onClick={() => setOpenPreview(false)}>
            <img src={images[currentIndex]} className="max-w-[90%] max-h-[90%] rounded-xl" onClick={(e) => e.stopPropagation()} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Job Content */}
          <section className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl border border-gray-100 p-8 min-h-[500px] shadow-sm">
              <div className="flex-1 ">
                <h1 className="text-3xl font-extrabold text-slate-800 mb-3">สร้าง Landing Page สำหรับ SaaS Product</h1>
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <span className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" /> ออกแบบ Ux/Ui
                  </span>
                  {/* <span className="flex items-center gap-1">
                      <Clock size={14} /> Fixed Price
                    </span> */}
                  <span className="flex items-center gap-1">
                    <p>ขายแล้ว : </p>
                    <p>3 </p>
                  </span>
                </div>
              </div>
              <hr className="border-gray-200 my-6" />
              <h2 className="text-xl font-bold text-slate-800 mb-4">รายละเอียดงาน</h2>
              <p className="text-slate-600 leading-relaxed">ต้องการฟรีแลนซ์ที่มีประสบการณ์พัฒนาเว็บไซต์ด้วย React และ Tailwind CSS เพื่อสร้าง Landing Page สำหรับ SaaS Product เน้นความเร็ว โหลดไว และ UX ที่ดี</p>
            </div>
          </section>

          {/* Right: Sidebar */}
          <aside className="space-y-6">
            {/* Salary */}
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4 justify-between px-0.5">
                <span className="text-xl font-extrabold text-slate-800">ราคาเริ่มต้น</span>
                <span className="text-xl font-extrabold text-indigo-600">฿3,000</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link to={`/job/${id}/apply`} className="bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                  สมัครงานนี้
                </Link>
                <Link to="/chat" className="bg-slate-100 text-slate-700 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  แชท
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 p-6">
              <h3 className="font-bold text-slate-800 mb-4">รีวิว</h3>
              <div className="flex items-center gap-3 mb-2">
                {/* <Briefcase size={18} className="text-indigo-600" /> */}
                {/* <span className="font-semibold">StartupX</span> */}
              </div>
              {/* <p className="text-slate-600 text-sm">บริษัท Startup ด้าน SaaS ที่เน้นการพัฒนาผลิตภัณฑ์คุณภาพสูง</p> */}
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default DetailFreelancer
