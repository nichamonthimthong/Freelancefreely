import { useState } from "react"
import api from "../api/axios"

const ReviewModal = ({ jobId, freelancerId, onClose, onSuccess }) => {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)

  const submitReview = async () => {
    try {
      setLoading(true)
      await api.post(`/jobs/${jobId}/finish-with-review`, {
        freelancerId,
        rating,
        comment,
      })
      onSuccess()
      onClose()
    } catch (err) {
      alert(err.response?.data?.message || "เกิดข้อผิดพลาด")
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <h3 className="text-lg font-bold mb-4">รีวิวฟรีแลนซ์</h3>

        {/* Rating */}
        <div className="mb-4">
          <label className="text-sm font-semibold">คะแนน</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="w-full border rounded-lg p-2 mt-1"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} ดาว
              </option>
            ))}
          </select>
        </div>

        {/* Comment */}
        <textarea
          className="w-full border rounded-lg p-2 mb-4"
          rows={4}
          placeholder="ความคิดเห็นเพิ่มเติม (ไม่บังคับ)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            disabled={loading}
            onClick={submitReview}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-bold"
          >
            ยืนยันจบงาน
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-300 py-2 rounded-lg"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  )
}

export default ReviewModal
