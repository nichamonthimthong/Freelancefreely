import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Main from "./Pages/Main"
import RegisterPage from "./Pages/Login/RegisterPage"
import Login from "./Pages/Login/Login"
import JobDetail from "./Pages/JobDetail"
import ApplyJob from "./Pages/ApplyJob"
import Chat from "./Pages/Chat"
import Favorites from "./Pages/Menu/Favorites"
import Profile from "./Pages/Menu/Profile"
import Settings from "./Pages/Menu/Settings"
import MyJobs from "./Pages/MyJobs"
import WebLayout from './layouts/WebLayout';
import ForgotPassword from "./Pages/Login/ForgotPassword"
import JobBoard from "./Pages/JobBoard"
import DetailFreelancer from "./Pages/DetailFreelancer"
import FreelancerProfileForm from "./Pages/Menu/FreelancerProfileForm"

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<WebLayout />}>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/" element={<Main />} />
        <Route path="/detailfreelancer/:id" element={<DetailFreelancer />} />

        <Route path="/job/:id" element={<JobDetail />} />
        <Route path="/job/:id/apply" element={<ApplyJob />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/freelancerprofile" element={<FreelancerProfileForm />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/my-jobs" element={<MyJobs />} />
        <Route path="/jobboard" element={<JobBoard />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
