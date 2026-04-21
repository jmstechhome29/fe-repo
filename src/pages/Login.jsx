import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/client.js'
import { useAuth } from '../api/auth.jsx'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await login(username, password)
      signIn(res.token, res.user)
      nav(res.user.role === 'ADMIN' ? '/admin' : '/interviewer')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h1>Interview Platform</h1>
        <p className="sub">Sign in to continue</p>
        {error && <div className="error">{error}</div>}
        <div className="form-group">
          <label>Username</label>
          <input value={username} onChange={e => setUsername(e.target.value)} required autoFocus />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'Signing in…' : 'Sign In'}
        </button>
        <div className="hint">
          <strong>Demo credentials:</strong><br />
          Admin: <code>admin</code> / <code>admin123</code><br />
          Interviewer: <code>interviewer1</code> / <code>pass123</code>
        </div>
      </form>
    </div>
  )
}
