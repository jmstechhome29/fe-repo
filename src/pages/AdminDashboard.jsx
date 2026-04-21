import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listCandidates, listInterviews } from '../api/client.js'

export default function AdminDashboard() {
  const [candidates, setCandidates] = useState([])
  const [interviews, setInterviews] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => {
    Promise.all([listCandidates(), listInterviews()])
      .then(([c, i]) => { setCandidates(c); setInterviews(i) })
      .catch(e => setErr(e.response?.data?.error || 'Failed to load data'))
  }, [])

  const byStatus = status => candidates.filter(c => c.status === status).length
  const upcoming = interviews.filter(
    i => i.status === 'SCHEDULED' && new Date(i.scheduledAt) > new Date()
  )
  const completed = interviews.filter(i => i.status === 'COMPLETED').length

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      {err && <div className="error">{err}</div>}

      <div className="row">
        <div className="card">
          <h3>Total Candidates</h3>
          <div style={{ fontSize: 32, fontWeight: 700, color: '#2563eb' }}>{candidates.length}</div>
          <div className="muted" style={{ marginTop: 8 }}>
            New: {byStatus('NEW')} · Scheduled: {byStatus('SCHEDULED')} · Hired: {byStatus('HIRED')}
          </div>
        </div>
        <div className="card">
          <h3>Total Interviews</h3>
          <div style={{ fontSize: 32, fontWeight: 700, color: '#7c3aed' }}>{interviews.length}</div>
          <div className="muted" style={{ marginTop: 8 }}>
            Upcoming: {upcoming.length} · Completed: {completed}
          </div>
        </div>
        <div className="card">
          <h3>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Link to="/candidates" className="btn btn-primary" style={{ textAlign: 'center' }}>Manage Candidates</Link>
            <Link to="/schedule" className="btn btn-secondary" style={{ textAlign: 'center' }}>Schedule Interview</Link>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Upcoming Interviews</h2>
        {upcoming.length === 0 ? <p className="muted">No upcoming interviews.</p> : (
          <table>
            <thead>
              <tr>
                <th>When</th><th>Candidate</th><th>Interviewer</th>
                <th>Position</th><th>Round</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.slice(0, 10).map(i => (
                <tr key={i.id}>
                  <td>{new Date(i.scheduledAt).toLocaleString()}</td>
                  <td>{i.candidateName}</td>
                  <td>{i.interviewerName}</td>
                  <td>{i.position || '—'}</td>
                  <td>{i.roundType || '—'}</td>
                  <td><span className={`badge badge-${i.status}`}>{i.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>All Interviews</h2>
        {interviews.length === 0 ? <p className="muted">No interviews yet.</p> : (
          <table>
            <thead>
              <tr>
                <th>When</th><th>Candidate</th><th>Interviewer</th>
                <th>Round</th><th>Status</th><th>Feedback</th>
              </tr>
            </thead>
            <tbody>
              {interviews.map(i => (
                <tr key={i.id}>
                  <td>{new Date(i.scheduledAt).toLocaleString()}</td>
                  <td>{i.candidateName}</td>
                  <td>{i.interviewerName}</td>
                  <td>{i.roundType || '—'}</td>
                  <td><span className={`badge badge-${i.status}`}>{i.status}</span></td>
                  <td>{i.hasFeedback ? '✅ Yes' : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
