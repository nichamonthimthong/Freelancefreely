import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Briefcase, Clock, DollarSign, CheckCircle, XCircle, AlertCircle, Search, Filter, TrendingUp } from "lucide-react";
import Navbar from "../Components/Navbar";

const MyJobs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data for user's jobs
  const allJobs = [
    {
      id: 1,
      title: "สร้าง Landing Page สำหรับ SaaS Product",
      company: "StartupX",
      budget: "฿30,000 – 45,000",
      status: "active",
      appliedDate: "15 มกราคม 2024",
      type: "Fixed Price"
    },
    {
      id: 2,
      title: "API Development & Integration",
      company: "Enterprise Solutions",
      budget: "฿2,500/วัน",
      status: "pending",
      appliedDate: "20 มกราคม 2024",
      type: "Daily"
    },
    {
      id: 3,
      title: "บำรุงรักษา Mobile App",
      company: "FinTech App",
      budget: "฿50k/เดือน",
      status: "completed",
      appliedDate: "10 มกราคม 2024",
      type: "Part-time"
    }
  ];

  // Filter jobs based on search and status
  const filteredJobs = allJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: allJobs.length,
    active: allJobs.filter(j => j.status === "active").length,
    pending: allJobs.filter(j => j.status === "pending").length,
    completed: allJobs.filter(j => j.status === "completed").length
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return (
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold flex items-center gap-1">
            <CheckCircle size={14} />
            กำลังทำงาน
          </span>
        );
      case "pending":
        return (
          <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold flex items-center gap-1">
            <AlertCircle size={14} />
            รอการตอบกลับ
          </span>
        );
      case "completed":
        return (
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold flex items-center gap-1">
            <CheckCircle size={14} />
            เสร็จสิ้น
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:underline mb-6"
        >
          <ArrowLeft size={18} /> กลับไปหน้าหลัก
        </Link>

        {/* Header */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Briefcase size={28} className="text-indigo-600" />
                <h1 className="text-3xl font-extrabold text-slate-800">งานของฉัน</h1>
              </div>
              <p className="text-slate-500">
                งานที่คุณได้สมัครไปทั้งหมด {allJobs.length} รายการ
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
              <div className="flex items-center gap-2 mb-1">
                <Briefcase size={18} className="text-indigo-600" />
                <span className="text-sm text-slate-600">ทั้งหมด</span>
              </div>
              <p className="text-2xl font-bold text-indigo-600">{stats.total}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle size={18} className="text-green-600" />
                <span className="text-sm text-slate-600">กำลังทำงาน</span>
              </div>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle size={18} className="text-yellow-600" />
                <span className="text-sm text-slate-600">รอตอบกลับ</span>
              </div>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp size={18} className="text-blue-600" />
                <span className="text-sm text-slate-600">เสร็จสิ้น</span>
              </div>
              <p className="text-2xl font-bold text-blue-600">{stats.completed}</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="ค้นหางาน..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white min-w-[180px]"
              >
                <option value="all">ทั้งหมด</option>
                <option value="active">กำลังทำงาน</option>
                <option value="pending">รอตอบกลับ</option>
                <option value="completed">เสร็จสิ้น</option>
              </select>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center">
            <Briefcase size={64} className="text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">ยังไม่มีงานที่สมัคร</h2>
            <p className="text-slate-500 mb-6">
              เริ่มหางานที่เหมาะกับคุณและสมัครเลย
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors"
            >
              ไปหางาน
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-3xl border border-gray-100 p-6 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <Link to={`/job/${job.id}`}>
                          <h3 className="text-xl font-bold text-slate-800 mb-2 hover:text-indigo-600 transition-colors">
                            {job.title}
                          </h3>
                        </Link>
                        <p className="text-slate-500 mb-2">{job.company}</p>
                      </div>
                      {getStatusBadge(job.status)}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <DollarSign size={16} className="text-indigo-600" />
                        <span className="font-semibold">{job.budget}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-slate-400" />
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400">สมัครเมื่อ:</span>
                        <span>{job.appliedDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link
                      to={`/job/${job.id}`}
                      className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-100 transition-colors"
                    >
                      ดูรายละเอียด
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyJobs;

