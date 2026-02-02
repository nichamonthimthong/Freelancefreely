// import axios from "axios"
// import { loadingStore } from "../stores/loadingstore"

// const baseURL = import.meta.env.MODE === "production" 
//   ? "https://api-freelancedevhub.vercel.app/api" 
//   : "http://localhost:5000/api"

// const api = axios.create({
//   baseURL: baseURL,
//   timeout: 10000,
// })

// let requestCount = 0

// api.interceptors.request.use(
//   (config) => {
//     requestCount++
//     loadingStore.show()

//     const token = localStorage.getItem("token")
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`
//     }
//     return config
//   },
//   (error) => Promise.reject(error)
// )

// api.interceptors.response.use(
//   (response) => {
//     requestCount--
//     if (requestCount === 0) loadingStore.hide()
//     return response
//   },
//   (error) => {
//     requestCount--
//     if (requestCount === 0) loadingStore.hide()

//     if (!error.response) {
//       alert("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้")
//       return Promise.reject(error)
//     }

//     const status = error.response.status
//     const data = error.response.data

//     // if (status === 401) {
//     //   if (data.code === "INVALID_CREDENTIALS") {
//     //     console.warn(data.message || "login faile")
//     //   } else {
//     //   console.warn(data.message || '')
//     //   alert("Session หมดอายุ กรุณาเข้าสู่ระบบใหม่")
//     //   localStorage.removeItem("token")
//     //   window.location.href = "/login"
//     //   }
//     // }
//     if (status === 401) {
//       const isLoginApi = error.config?.url?.includes("/login")


//       if (isLoginApi) {
//         console.warn(data.message || "Login failed")
//       } else {
//         alert("Session หมดอายุ กรุณาเข้าสู่ระบบใหม่")
//         localStorage.removeItem("token")
//         localStorage.removeItem("user")
//         localStorage.removeItem("profilePic")
//         window.location.href = "/login"
//       }
//     }

//     if (status === 403) {
//       alert("คุณไม่มีสิทธิ์เข้าถึงข้อมูลนี้")
//     }
//     if (status === 404) {
//       console.warn("ไม่พบข้อมูลหรือ API")
//     }
//     if (status >= 500) {
//       alert("Server มีปัญหา กรุณาลองใหม่ภายหลัง")
//     }
//     if (status === 400) {
//       console.log(error?.response?.data)
//     }

//     return Promise.reject(error)
//   }
// )

// export default api

import axios from "axios"
import Swal from "sweetalert2" 
import { loadingStore } from "../stores/loadingstore"

const baseURL = import.meta.env.MODE === "production" 
  ? "https://api-freelancedevhub.vercel.app/api" 
  : "http://localhost:5000/api"

const api = axios.create({
  baseURL: baseURL,
  timeout: 10000,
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
  async (error) => { 
    requestCount--
    if (requestCount === 0) loadingStore.hide()


    if (!error.response) {
      Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด',
        text: 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้',
        confirmButtonText: 'ตกลง'
      })
      return Promise.reject(error)
    }

    const status = error.response.status
    const data = error.response.data

    if (status === 401) {
      const isLoginApi = error.config?.url?.includes("/login")

      if (isLoginApi) {

        console.warn(data.message || "Login failed")
      } else {

        await Swal.fire({
            icon: 'warning',
            title: 'Session หมดอายุ',
            text: 'กรุณาเข้าสู่ระบบใหม่',
            confirmButtonText: 'ไปหน้าล็อกอิน',
            allowOutsideClick: false // บังคับกดปุ่ม
        })
        
        localStorage.removeItem("token")
        localStorage.removeItem("user") // ลบ user data ด้วย (ถ้ามี)
        window.location.href = "/login"
      }
    }

    // กรณี 403: Forbidden
    if (status === 403) {
      Swal.fire({
        icon: 'error',
        title: 'ไม่มีสิทธิ์เข้าถึง',
        text: 'คุณไม่มีสิทธิ์เข้าถึงข้อมูลในส่วนนี้',
        confirmButtonText: 'ตกลง'
      })
    }

    // กรณี 404: Not Found (ปกติไม่ค่อย Alert แต่ log ไว้)
    if (status === 404) {
      console.warn("ไม่พบข้อมูลหรือ API")
    }

    // กรณี 500+: Server Error
    if (status >= 500) {
      Swal.fire({
        icon: 'error',
        title: 'Server Error',
        text: 'ระบบมีปัญหา กรุณาลองใหม่ภายหลัง',
        confirmButtonText: 'ตกลง'
      })
    }

    // กรณี 400: Bad Request
    if (status === 400) {
      console.log(error?.response?.data)
      // ถ้าอยาก Alert error ที่ส่งมาจากหลังบ้านด้วย ให้เปิดบรรทัดล่างนี้:
      // Swal.fire({ icon: 'error', title: 'ข้อมูลไม่ถูกต้อง', text: data.message || 'กรุณาตรวจสอบข้อมูล' })
    }

    return Promise.reject(error)
  }
)

export default api