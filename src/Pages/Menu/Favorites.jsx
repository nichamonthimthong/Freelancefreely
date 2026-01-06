import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Heart, MapPin, DollarSign, Clock, Star, Trash2 } from "lucide-react";
import Navbar from "../../Components/Navbar";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  // โหลดรายการโปรดจาก localStorage
  useEffect(() => {
    const updateFavorites = () => {
      const savedFavorites = localStorage.getItem('favoriteJobs');
      if (savedFavorites) {
        setFavorites(JSON.parse(savedFavorites));
      } else {
        setFavorites([]);
      }
    };

    updateFavorites();
    // ฟัง custom event เมื่อมีการอัพเดทรายการโปรด
    window.addEventListener('favoritesUpdated', updateFavorites);
    // ฟังการเปลี่ยนแปลงใน localStorage (เมื่อมีการเพิ่ม/ลบรายการโปรดจาก tab อื่น)
    window.addEventListener('storage', updateFavorites);

    return () => {
      window.removeEventListener('favoritesUpdated', updateFavorites);
      window.removeEventListener('storage', updateFavorites);
    };
  }, []);

  // ฟังก์ชันลบรายการโปรด
  const removeFavorite = (jobId) => {
    const updatedFavorites = favorites.filter(job => job.id !== jobId);
    setFavorites(updatedFavorites);
    localStorage.setItem('favoriteJobs', JSON.stringify(updatedFavorites));
    // Trigger custom event เพื่อให้ Navbar อัพเดทจำนวนรายการโปรด
    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  return (
    <div className="min-h-screen flex flex-1 bg-slate-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline mb-6"
        >
          <ArrowLeft size={18} /> กลับไปหน้ารวมงาน
        </Link>

        {/* Header */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart size={28} className="text-red-500 fill-red-500" />
            <h1 className="text-3xl font-extrabold text-slate-800">รายการโปรด</h1>
          </div>
          <p className="text-slate-500">
            งานที่คุณบันทึกไว้ทั้งหมด {favorites.length} รายการ
          </p>
        </div>

        {/* Favorites List */}
        {favorites.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
            <Heart size={64} className="text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">ยังไม่มีรายการโปรด</h2>
            <p className="text-slate-500 mb-6">
              เพิ่มงานที่คุณสนใจเข้าไปในรายการโปรดเพื่อดูภายหลัง
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
            >
              ไปหางาน
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-3xl border border-gray-100 p-6 hover:shadow-lg transition-all relative group"
              >
                {/* Remove Button */}
                <button
                  onClick={() => removeFavorite(job.id)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  title="ลบออกจากรายการโปรด"
                >
                  <Trash2 size={18} />
                </button>

                {/* Job Content */}
                <Link to={`/job/${job.id}`} className="block">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-medium">{job.company}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-600">
                      <DollarSign size={18} className="text-indigo-600" />
                      <span className="font-semibold">{job.budget}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <MapPin size={16} />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <Clock size={16} />
                      <span>{job.type}</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;

