import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../api/auth.jsx'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const nav = useNavigate()

  const logout = () => {
    signOut()
    nav('/login')
  }

  return (
    <nav className="navbar">
      <div className="brand">📋 Interview Platform</div>
      <div className="links">
        {user.role === 'ADMIN' && (
          <>
            <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
            <NavLink to="/candidates" className={({ isActive }) => isActive ? 'active' : ''}>Candidates</NavLink>
            <NavLink to="/schedule" className={({ isActive }) => isActive ? 'active' : ''}>Schedule</NavLink>
          </>
        )}
        {user.role === 'INTERVIEWER' && (
          <NavLink to="/interviewer" className={({ isActive }) => isActive ? 'active' : ''}>My Interviews</NavLink>
        )}
        <span>👤 {user.fullName || user.username} ({user.role})</span>
        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  )
}
