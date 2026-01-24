import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom"
import Main from "./Pages/Main"
import RegisterPage from "./Pages/Login/RegisterPage"
import Login from "./Pages/Login/Login"
import JobDetail from "./Pages/JobDetail"
import Chat from "./Pages/Chat"
import MyProfile from "./Pages/Menu/MyProfile"
import Settings from "./Pages/Menu/Settings"
import WebLayout from "./layouts/WebLayout"
import ForgotPassword from "./Pages/Login/ForgotPassword"
import JobBoard from "./Pages/JobBoard"
import DetailFreelancer from "./Pages/DetailFreelancer"
import { LoadingProvider } from "./context/LoadingContext"
import Profile from "./Pages/Profile"

import AdminLayout from './layouts/AdminLayout';
import AdminProfile from "./Pages/Admin/AdminProfile"
import AdminFreelancerInfo from "./Pages/Admin/AdminFreelancerInfo"
import AdminEmployerInfo from "./Pages/Admin/AdminEmployerInfo"
import AdminEmployerReports from "./Pages/Admin/AdminEmployerReports"
import AdminUsers from "./Pages/Admin/AdminUsers"
import { AdminIncomingReports, AdminReportHistory } from "./Pages/Admin/AdminReports"

const ProtectedRoute = ({ allowedRoles }) => {
  const userStr = localStorage.getItem("user")
  const user = userStr ? JSON.parse(userStr) : null

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

function App() {
  return (
    <Router>
      <LoadingProvider>
        <Routes>
          <Route element={<WebLayout />}>
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            <Route path="/" element={<Main />} />
            <Route path="/detailfreelancer/:id" element={<DetailFreelancer />} />
            <Route path="/detailfreelancer" element={<DetailFreelancer />} />

            <Route path="/job/:id" element={<JobDetail />} />

            <Route path="/myprofile" element={<MyProfile />} />
            <Route path="/profile/:id" element={<Profile />} />

            <Route path="/chat" element={<Chat />} />

            <Route path="/settings" element={<Settings />} />
            <Route path="/jobboard" element={<JobBoard />} />

            <Route path="/admin/profile" element={<AdminProfile />} />
            <Route path="/admin/freelancer-info" element={<AdminFreelancerInfo />} />
            <Route path="/admin/employer-info" element={<AdminEmployerInfo />} />
            <Route path="/admin/employer-reports" element={<AdminEmployerReports />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminLayout />}>
              {/* ใช้ Relative Path (ไม่ต้องมี /admin นำหน้า) */}
              <Route index element={<Navigate to="users" replace />} />
              
              <Route path="users" element={<AdminUsers />} />
              <Route path="reports" element={<AdminIncomingReports />} />
              <Route path="report-history" element={<AdminReportHistory />} />
              
              {/* ถ้ามีหน้าอื่นๆ ให้ใส่ตรงนี้ */}
              {/* <Route path="profile" element={<AdminProfile />} /> */}
            </Route>
          </Route>
        </Routes>
      </LoadingProvider>
    </Router>
  )
}

export default App
