import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../api/axios"

const DetailFreelancer = () => {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/freelancers/${id}`)
        setData(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDetail()
  }, [id])

  if (loading) return <p>Loading...</p>
  if (!data) return <p>ไม่พบข้อมูล</p>

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Banner */}
      <div className="h-64 rounded-3xl overflow-hidden mb-6">
        <img
          src={data.banner}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Header */}
      <div className="flex items-center gap-6 mb-8">
        <div className="w-20 h-20 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold">
          {data.user.displayName[0]}
        </div>

        <div>
          <h1 className="text-3xl font-extrabold">
            {data.user.displayName}
          </h1>
          <p className="text-slate-500">{data.title}</p>
        </div>
      </div>

      {/* Info */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <section>
            <h3 className="font-bold mb-2">เกี่ยวกับฉัน</h3>
            <p className="text-slate-600">{data.bio}</p>
          </section>

          <section>
            <h3 className="font-bold mb-2">ทักษะ</h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="bg-white rounded-3xl border p-6 space-y-4">
          <div>
            <p className="text-sm text-slate-500">ค่าจ้างเริ่มต้น</p>
            <p className="text-2xl font-bold text-indigo-600">
              {data.rate}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">ประสบการณ์</p>
            <p>{data.experience}</p>
          </div>

          <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">
            จ้างงาน
          </button>
        </div>
      </div>
    </div>
  )
}

export default DetailFreelancer
