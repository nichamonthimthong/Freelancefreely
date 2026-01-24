import { useState, useEffect } from "react"
import { AlertTriangle, Clock, CheckCircle2, XCircle, Eye, Loader2 } from "lucide-react"
import api from "../../api/axios"

// Component กลางสำหรับแสดงตาราง
const ReportTable = ({ isHistory = false }) => {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  // 1. Fetch Reports
  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = async () => {
    try {
      setLoading(true)
      const res = await api.get("/reports") // API เส้นดึง Report ทั้งหมด
      setReports(res.data)
    } catch (err) {
      console.error("Failed to fetch reports", err)
    } finally {
      setLoading(false)
    }
  }

  // 2. Update Status Function
  const handleUpdateStatus = async (id, newStatus) => {
    if(!window.confirm(`คุณต้องการเปลี่ยนสถานะเป็น "${newStatus}" ใช่หรือไม่?`)) return;

    try {
        await api.patch(`/reports/${id}`, { status: newStatus })
        // อัปเดต Local State
        setReports(reports.map(r => r._id === id ? { ...r, status: newStatus } : r))
    } catch (err) {
        alert("เกิดข้อผิดพลาด")
        console.error(err)
    }
  }

  // 3. Filter Logic (แยกแท็บ)
  const filteredReports = reports.filter(r => 
    isHistory 
      ? ["resolved", "dismissed"].includes(r.status) 
      : ["pending", "investigating"].includes(r.status)
  )

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending": return <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs flex items-center gap-1 w-fit"><Clock size={12}/> รอดำเนินการ</span>
      case "investigating": return <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs flex items-center gap-1 w-fit"><Eye size={12}/> กำลังตรวจสอบ</span>
      case "resolved": return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs flex items-center gap-1 w-fit"><CheckCircle2 size={12}/> แก้ไขแล้ว</span>
      case "dismissed": return <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs flex items-center gap-1 w-fit"><XCircle size={12}/> ยกคำร้อง</span>
      default: return null
    }
  }

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin text-indigo-600" size={40}/></div>

  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
            {isHistory ? "ประวัติการรายงาน" : "เรื่องร้องเรียนใหม่"}
        </h1>
        <p className="text-slate-500 text-sm">
            {isHistory ? "รายการที่ได้รับการตรวจสอบและปิดงานแล้ว" : "รายการที่รอการตรวจสอบจาก Admin"}
        </p>
      </div>

      <div className="grid gap-4">
        {filteredReports.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
                <p>ไม่มีข้อมูลในขณะนี้</p>
            </div>
        ) : (
            filteredReports.map((report) => (
            <div key={report._id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6">
                
                {/* ข้อมูลรายงาน */}
                <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between md:justify-start gap-3">
                        {getStatusBadge(report.status)}
                        <span className="text-xs text-slate-400">
                            {new Date(report.createdAt).toLocaleDateString('th-TH')}
                        </span>
                    </div>
                    
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <AlertTriangle size={18} className="text-red-500" />
                        {report.reason?.toUpperCase() || "ไม่ระบุหัวข้อ"}
                    </h3>
                    
                    <p className="text-slate-600 text-sm bg-slate-50 p-3 rounded-lg border border-slate-100">
                        "{report.description}"
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
                        <span>ผู้แจ้ง: <span className="font-semibold text-indigo-600">{report.reporter?.name || "Unknown"}</span></span>
                        <span className="hidden md:inline">•</span>
                        <span>ผู้ถูกรายงาน: <span className="font-semibold text-red-600">{report.targetUser?.name || "Unknown"}</span></span>
                    </div>
                </div>

                {/* ปุ่ม Action (เฉพาะหน้า Active) */}
                {!isHistory && (
                    <div className="flex md:flex-col gap-2 justify-end border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 min-w-[150px]">
                        <button 
                            onClick={() => handleUpdateStatus(report._id, "resolved")}
                            className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                            ยืนยัน/แก้ไขแล้ว
                        </button>
                        <button 
                            onClick={() => handleUpdateStatus(report._id, "dismissed")}
                            className="flex-1 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            ยกคำร้อง
                        </button>
                        
                        {report.status === 'pending' && (
                             <button 
                                onClick={() => handleUpdateStatus(report._id, "investigating")}
                                className="flex-1 px-4 py-2 text-blue-600 text-xs hover:underline mt-2"
                             >
                                กดรับเรื่อง (กำลังตรวจสอบ)
                             </button>
                        )}
                    </div>
                )}
            </div>
            ))
        )}
      </div>
    </div>
  )
}

// Export 2 Component ย่อย
export const AdminIncomingReports = () => <ReportTable isHistory={false} />
export const AdminReportHistory = () => <ReportTable isHistory={true} />