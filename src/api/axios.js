import axios from "axios"
import { loadingStore } from "../stores/loadingstore"



const api = axios.create({
  // baseURL: "http://localhost:5000/api",
  baseURL: "https://api-freelancedevhub.vercel.app/api",
  timeout: 8000,
})

let requestCount = 0

api.interceptors.request.use(
  (config) => {
    requestCount++
    loadingStore.show()

    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)


api.interceptors.response.use(
  (response) => {
    requestCount--
    if (requestCount === 0) loadingStore.hide()
    return response
  },
  (error) => {
    requestCount--
    if (requestCount === 0) loadingStore.hide()
      
      if (!error.response) {
        alert("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้")
        return Promise.reject(error)
      }

      const status = error.response.status
      // if (error.response?.status === 401) {
      //   alert("Session หมดอายุ กรุณาเข้าสู่ระบบใหม่")
      //   localStorage.removeItem("token")
      //   window.location.href = "/login"
      // }
    if (status === 401) {
      alert("Session หมดอายุ กรุณาเข้าสู่ระบบใหม่")
      localStorage.removeItem("token")
      window.location.href = "/login"
    }
    if (status === 403) { alert("คุณไม่มีสิทธิ์เข้าถึงข้อมูลนี้") }
    if (status === 404) { console.warn("ไม่พบข้อมูลหรือ API") }
    if (status >= 500) { alert("Server มีปัญหา กรุณาลองใหม่ภายหลัง") }
    if (status === 400) { console.log(error?.response?.data) }

    return Promise.reject(error)
  }
)

export default api
