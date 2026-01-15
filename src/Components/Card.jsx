import React, { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Star, DollarSign, Clock, Award, Zap } from "lucide-react"
import api from "../api/axios"

export const JobCard = ({ job }) => {
  const getStatusBadge = (status) => {
    if (status === "in_progress") {
      return (
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
          กำลังทำ
        </span>
      )
    }
    if (status === "completed") {
      return (
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
          เสร็จสิ้น
        </span>
      )
    }
    return null
  }
  
  return (
    <Link to={`/job/${job._id}`} className="block">
      <div className="group bg-white rounded-3xl border border-gray-100 p-6 hover:shadow-2xl hover:shadow-indigo-100/70 transition-all duration-300 cursor-pointer flex flex-col h-full relative overflow-hidden transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-indigo-400">
        {/* Urgent Badge */}
        {/* {job.urgent && (
        <div className="absolute top-0 right-0 p-3 bg-gradient-to-br from-rose-500 to-red-600 text-white text-xs font-bold rounded-tr-3xl rounded-bl-xl shadowmd flex items-center gap-1">
          <Zap size={14} className="animate-pulse" />
          URGENT
        </div>
      )} */}

        {job.status && (
          <div className="absolute top-4 right-4 z-10">
            {getStatusBadge(job.status)}
          </div>
        )}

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
}

export const FreelancerCard = ({ freelancer }) => {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/detailfreelancer/${freelancer.id}`)}
      className="bg-white rounded-3xl overflow-hidden border border-gray-100
                    hover:shadow-2xl hover:shadow-indigo-100/60
                    transition-all cursor-pointer group"
    >
      {/* Banner */}
      <div className="relative h-44 overflow-hidden rounded-t-3xl">
        {/* <img src={freelancer.banner} alt={freelancer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> */}
        <img src="/src/assets/image/default-banner.png" alt={freelancer.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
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
            <span>{freelancer.title || 'title'}</span>

            {/* <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-white flex items-center justify-center text-lg font-bold">{freelancer.avatar}</div> */}
            {/* <ProfileCard userId={freelancer.user} /> */}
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

export const ReviewCard = ({ review }) => {
  if(!review) return

  return (
    <div className="flex flex-col justify-between  bg-white rounded-3xl p-6 shadow-sm">
      <div className="flex justify-between">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white flex items-center justify-center text-lg font-bold">{review.avatar}</div>
          <div>
            <h4 className="font-bold text-slate-800">{review.name}</h4>
            <p className="text-sm text-slate-500">{review.createDate}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className={`fill-yellow-400 ${i < review.rating ? "text-yellow-400" : "text-gray-300"}`} />
          ))}
        </div>
      </div>

      <p className="text-slate-600 text-sm">{review.comment}</p>
    </div>
  )
}

export const ProfileCard = ({ userId }) => {
  const [profileData, setProfileData] = useState({})

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get(`/users/${userId}`)
        setProfileData(res.data)
      } catch (err) {
        console.error("Failed to fetch jobs", err)
      }
    }
    fetchProfile();
  },[userId])

  return (
    <Link to={`/profile/${profileData._id}`} className="rounded-xl">
      <div className="flex items-center gap-2 ">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 text-white flex items-center justify-center text-lg font-bold">{profileData.name?.[0] || 'undefind'?.[0]}</div>
        <div>
          <h4 className="font-medium text-slate-700">{profileData.name || 'undefind'}</h4>
          {/* <p className="text-sm text-slate-500">{profileData.title}</p> */}
        </div>
      </div>
    </Link>
  )
}

export const SectionCard = ({ title, icon: Icon, children, tab = [], className = "", overflow }) => {
  const [activeTab, setActiveTab] = useState(tab[0]?.key)
  return (
    <div className={`flex flex-col bg-white rounded-3xl p-8 shadow-sm space-y-4 ${className}`}>
      <h3 className={`text-lg font-bold mb-6 flex items-center gap-2 ${title ? "" : "hidden"}`}>
        {Icon && <Icon size={18} />} {title}
      </h3>
      {tab.length > 0 && (
        <div className="flex gap-2">
          {tab.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-3 py-1 rounded-lg text-md font-medium sm:text-sm transition
                    ${activeTab === t.key ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      <div className={`space-y-6 ${overflow ? "overflow-y-auto" : ""}`}>{typeof children === "function" ? children(activeTab) : children}</div>
      {/* <div className="space-y-6">{children}</div> */}
    </div>
  )
}


export const ApplicantCard = ({ applicant, canAccept, jobId, onAccept }) => {
  const accept = async () => {
    await api.post(`/jobs/${jobId}/accept/${applicant.user}`)
    onAccept
  }

  return (
   <div className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all  p-5 mt-3">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <div className="w-full sm:flex-1">
          <ProfileCard userId={applicant.user} />
        </div>

        <div className="flex items-center sm:self-start w-full sm:w-auto mt-2 sm:mt-0">
          {/* {canAccept && applicant.status === "pending" ? (
            <button
              onClick={accept}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 active:scale-95 text-white px-5 py-2 rounded-lg text-sm font-medium transition-transform shadow-sm"
            >
              จ้างงาน
            </button>
           ) : (
            applicant.status !== "pending" && (
              <div className={`
                w-full sm:w-auto text-center px-3 py-1.5 rounded-lg text-xs font-bold border
                ${applicant.status === "accepted" 
                  ? "bg-green-50 text-green-700 border-green-200" 
                  : "bg-red-50 text-red-700 border-red-200"}
              `}>
                {applicant.status === "accepted" ? "✔ รับทำงานแล้ว" : "✖ ไม่ได้รับเลือก"}
              </div>
            )
          )} */}
          {canAccept ? (
            <button
              onClick={accept}
              className="w-full sm:w-auto bg-green-600 hover:bg-green-700 active:scale-95 text-white px-5 py-2 rounded-lg text-sm font-medium transition-transform shadow-sm"
            >
              จ้างงาน
              </button>
          ) : (
              <></>
          )
          }
        </div>
      </div>

      {applicant.message && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <p className="text-sm text-gray-600 leading-relaxed">
            {applicant.message}
          </p>
        </div>
      )}

    </div>
  )
}