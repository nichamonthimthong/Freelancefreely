import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Main from "./Pages/Main"
import RegisterPage from "./Pages/Login/RegisterPage"
import Login from "./Pages/Login/Login"
import JobDetail from "./Pages/JobDetail"
import Chat from "./Pages/Chat"
import MyProfile from "./Pages/Menu/MyProfile"
import Settings from "./Pages/Menu/Settings"
import WebLayout from './layouts/WebLayout';
import ForgotPassword from "./Pages/Login/ForgotPassword"
import JobBoard from "./Pages/JobBoard"
import DetailFreelancer from "./Pages/DetailFreelancer"
import { LoadingProvider } from "./context/LoadingContext"
import Profile from "./Pages/Profile"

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
        </Route>
      </Routes>
      </LoadingProvider>
    </Router>
  )
}

export default App
