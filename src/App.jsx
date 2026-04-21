import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './api/auth.jsx'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Candidates from './pages/Candidates.jsx'
import ScheduleInterview from './pages/ScheduleInterview.jsx'
import InterviewerDashboard from './pages/InterviewerDashboard.jsx'
import FeedbackForm from './pages/FeedbackForm.jsx'
import Navbar from './components/Navbar.jsx'

function RequireAuth({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}

function Home() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role === 'ADMIN') return <Navigate to="/admin" replace />
  return <Navigate to="/interviewer" replace />
}

function Shell({ children }) {
  const { user } = useAuth()
  return (
    <>
      {user && <Navbar />}
      {children}
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Shell>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />

          <Route path="/admin" element={
            <RequireAuth role="ADMIN"><AdminDashboard /></RequireAuth>
          } />
          <Route path="/candidates" element={
            <RequireAuth role="ADMIN"><Candidates /></RequireAuth>
          } />
          <Route path="/schedule" element={
            <RequireAuth role="ADMIN"><ScheduleInterview /></RequireAuth>
          } />

          <Route path="/interviewer" element={
            <RequireAuth role="INTERVIEWER"><InterviewerDashboard /></RequireAuth>
          } />
          <Route path="/feedback/:id" element={
            <RequireAuth role="INTERVIEWER"><FeedbackForm /></RequireAuth>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Shell>
    </AuthProvider>
  )
}
