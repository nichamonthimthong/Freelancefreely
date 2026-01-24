import { useState } from "react"
import { User, FileWarning, Check, X, Clock, Image as ImageIcon, ChevronRight } from "lucide-react"

const STATUS = {
  pending: "รอดำเนินการ",
  approved: "อนุมัติแล้ว",
  rejected: "ไม่อนุมัติ",
}

const initialReports = [
  {
    id: 1,
    employerName: "ผู้ว่าจ้าง A",
    reportedName: "ฟรีแลนซ์ สมชาย",
    reason: "ฟรีแลนซ์ส่งงานล่าช้า ไม่มีการติดต่อ",
    detail: "ผู้รับเหมารายนี้ส่งงานล่าช้ากว่ากำหนด 2 สัปดาห์ และไม่ตอบข้อความหรือโทรกลับตลอดระยะเวลาดังกล่าว ได้แนบภาพหลักฐานการแชทและสัญญาว่าจ้างไว้",
    evidenceImages: ["https://picsum.photos/400/300?random=1", "https://picsum.photos/400/300?random=2"],
    status: "pending",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    employerName: "ผู้ว่าจ้าง B",
    reportedName: "ฟรีแลนซ์ สมหญิง",
    reason: "งานไม่ตรงตามที่ตกลง ต้องการขอคืนเงิน",
    detail: "งานที่ส่งมอบไม่ตรงตาม scope ในสัญญา ฝั่งฟรีแลนซ์ยืนยันว่าได้ทำครบแล้ว แต่ผลลัพธ์ไม่ตรง specification ที่ตกลงกัน ขอให้แอดมินช่วยตรวจสอบและพิจารณาคืนเงินตามสัญญา",
    evidenceImages: ["https://picsum.photos/400/300?random=3", "https://picsum.photos/400/300?random=4", "https://picsum.photos/400/300?random=5"],
    status: "pending",
    createdAt: "2024-01-14",
  },
  {
    id: 3,
    employerName: "ผู้ว่าจ้าง C",
    reportedName: "ฟรีแลนซ์ วิชัย",
    reason: "พบพฤติกรรมไม่เหมาะสมในการสื่อสาร",
    detail: "ฟรีแลนซ์ใช้คำพูดไม่เหมาะสมในแชทและมีการข่มขู่ว่าจะยกเลิกงานกลางคัน แนบภาพแชทไว้",
    evidenceImages: ["https://picsum.photos/400/300?random=6"],
    status: "approved",
    createdAt: "2024-01-13",
  },
  {
    id: 4,
    employerName: "ผู้ว่าจ้าง D",
    reportedName: "ฟรีแลนซ์ มณี",
    reason: "รายงานผิดประเภท ขอถอนคำร้อง",
    detail: "รายงานไปด้วยความเข้าใจผิด ตอนนี้เคลียร์กับฟรีแลนซ์เรียบร้อยแล้ว ขอถอนคำร้อง",
    evidenceImages: [],
    status: "rejected",
    createdAt: "2024-01-12",
  },
]

function StatusBadge({ status }) {
  const styles = {
    pending: "bg-amber-100 text-amber-700 border-amber-200",
    approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
    rejected: "bg-red-100 text-red-700 border-red-200",
  }
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${styles[status] || styles.pending}`}>
      {status === "pending" && <Clock size={12} />}
      {status === "approved" && <Check size={12} />}
      {status === "rejected" && <X size={12} />}
      {STATUS[status] || status}
    </span>
  )
}

function ReportDetailModal({ report, onClose, onApprove, onReject }) {
  if (!report) return null

  const images = report.evidenceImages || []
  const detail = report.detail || report.reason

  return (
    <div className="fixed inset-0 z-[999] flex items-start justify-center pt-24 pb-10 px-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <div
        className="relative w-full max-w-2xl max-h-[calc(100vh-8rem)] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 shrink-0">
          <h2 className="text-xl font-bold text-slate-900">รายละเอียดรายงาน</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors"
            aria-label="ปิด"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
              <User size={18} className="text-slate-500" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">{report.employerName}</p>
              <p className="text-sm text-slate-500">{report.createdAt}</p>
            </div>
            <StatusBadge status={report.status} />
          </div>

          {report.reportedName && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3">
              <h3 className="text-sm font-semibold text-amber-800 mb-1">ผู้ว่าจ้างรายงานใคร</h3>
              <p className="text-slate-800 font-medium">{report.reportedName}</p>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-2">เหตุผล / สรุป</h3>
            <p className="text-slate-600 text-sm">{report.reason}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-2">รายละเอียดทั้งหมด</h3>
            <p className="text-slate-600 text-sm whitespace-pre-wrap">{detail}</p>
          </div>

          {images.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1">
                <ImageIcon size={16} />
                รูปหลักฐาน ({images.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((src, i) => (
                  <a
                    key={i}
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-xl overflow-hidden border border-slate-200 hover:border-indigo-300 transition-colors aspect-[4/3] bg-slate-100"
                  >
                    <img src={src} alt={`หลักฐาน ${i + 1}`} className="w-full h-full object-cover" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {report.status === "pending" && (onApprove || onReject) && (
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-slate-200 shrink-0 bg-slate-50">
            <button
              type="button"
              onClick={() => onReject(report.id)}
              className="px-4 py-2 rounded-full text-white text-sm font-medium bg-red-600 hover:bg-red-500 transition-colors flex items-center gap-1"
            >
              <X size={16} />
              ไม่อนุมัติ
            </button>
            <button
              type="button"
              onClick={() => onApprove(report.id)}
              className="px-4 py-2 rounded-full text-white text-sm font-medium bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center gap-1"
            >
              <Check size={16} />
              อนุมัติ
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function AdminEmployerReports() {
  const [reports, setReports] = useState(initialReports)
  const [selectedReport, setSelectedReport] = useState(null)

  const handleApprove = (id) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status: "approved" } : r)))
    setSelectedReport(null)
  }

  const handleReject = (id) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status: "rejected" } : r)))
    setSelectedReport(null)
  }

  const openDetail = (r) => setSelectedReport(r)
  const closeDetail = () => setSelectedReport(null)

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <FileWarning size={24} className="text-indigo-400" />
        รายงานจากผู้ว่าจ้าง
      </h1>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-4 px-4 text-slate-800 font-semibold">ผู้รายงาน</th>
                <th className="py-4 px-4 text-slate-800 font-semibold">รายงาน</th>
                <th className="py-4 px-4 text-slate-800 font-semibold">รายละเอียด / เหตุผล</th>
                <th className="py-4 px-4 text-slate-800 font-semibold text-center">วันที่รายงาน</th>
                <th className="py-4 px-4 text-slate-800 font-semibold text-center">สถานะ</th>
                <th className="py-4 px-4 text-slate-800 font-semibold text-center">การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                        <User size={18} className="text-slate-500" />
                      </div>
                      <span className="font-medium text-slate-800">{r.employerName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-slate-700 text-sm font-medium">{r.reportedName || "-"}</span>
                  </td>
                  <td className="py-4 px-4">
                    <button
                      type="button"
                      onClick={() => openDetail(r)}
                      className="w-full text-left text-slate-600 text-sm max-w-xs truncate block px-2 py-1 -mx-2 -my-1 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center justify-between gap-2 group"
                    >
                      <span className="truncate">{r.reason}</span>
                      <ChevronRight size={16} className="shrink-0 text-slate-400 group-hover:text-indigo-500" />
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center text-slate-600 text-sm">{r.createdAt}</td>
                  <td className="py-4 px-4 text-center">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      {r.status === "pending" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleApprove(r.id)}
                            className="px-3 py-1.5 rounded-full text-white text-sm font-medium bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center gap-1"
                          >
                            <Check size={14} />
                            อนุมัติ
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReject(r.id)}
                            className="px-3 py-1.5 rounded-full text-white text-sm font-medium bg-red-600 hover:bg-red-500 transition-colors flex items-center gap-1"
                          >
                            <X size={14} />
                            ไม่อนุมัติ
                          </button>
                        </>
                      ) : (
                        <span className="text-slate-400 text-sm">ดำเนินการแล้ว</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {reports.length === 0 && (
          <div className="py-12 text-center text-slate-500">
            <FileWarning size={40} className="mx-auto mb-2 opacity-50" />
            <p>ยังไม่มีรายงานจากผู้ว่าจ้าง</p>
          </div>
        )}
      </div>

      <ReportDetailModal
        report={selectedReport}
        onClose={closeDetail}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  )
}
