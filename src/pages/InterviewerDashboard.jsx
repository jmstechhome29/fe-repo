import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listInterviews, downloadResumeUrl } from '../api/client.js'

export default function InterviewerDashboard() {
  const [items, setItems] = useState([])
  const [err, setErr] = useState('')

  useEffect(() => {
    listInterviews().then(setItems).catch(e => setErr(e.response?.data?.error || 'Load failed'))
  }, [])

  const upcoming = items.filter(i =>
    i.status === 'SCHEDULED' && new Date(i.scheduledAt) > new Date()
  )
  const past = items.filter(i => !upcoming.includes(i))

  return (
    <div className="container">
      <h1>My Interviews</h1>
      {err && <div className="error">{err}</div>}

      <div className="card">
        <h2>Upcoming ({upcoming.length})</h2>
        {upcoming.length === 0 ? <p className="muted">No upcoming interviews.</p> : (
          <table>
            <thead>
              <tr>
                <th>When</th><th>Candidate</th><th>Position</th>
                <th>Round</th><th>Duration</th><th>Meeting</th>
              </tr>
            </thead>
            <tbody>
              {upcoming.map(i => (
                <tr key={i.id}>
                  <td>{new Date(i.scheduledAt).toLocaleString()}</td>
                  <td>
                    {i.candidateName}<br />
                    <a className="muted" href={downloadResumeUrl(i.candidateId)} target="_blank" rel="noreferrer">
                      📄 Resume
                    </a>
                  </td>
                  <td>{i.position || '—'}</td>
                  <td>{i.roundType || '—'}</td>
                  <td>{i.durationMinutes} min</td>
                  <td>{i.meetingLink ? <a href={i.meetingLink} target="_blank" rel="noreferrer">Join</a> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="card">
        <h2>Past / Completed ({past.length})</h2>
        {past.length === 0 ? <p className="muted">No past interviews yet.</p> : (
          <table>
            <thead>
              <tr>
                <th>When</th><th>Candidate</th><th>Round</th>
                <th>Status</th><th>Feedback</th>
              </tr>
            </thead>
            <tbody>
              {past.map(i => (
                <tr key={i.id}>
                  <td>{new Date(i.scheduledAt).toLocaleString()}</td>
                  <td>{i.candidateName}</td>
                  <td>{i.roundType || '—'}</td>
                  <td><span className={`badge badge-${i.status}`}>{i.status}</span></td>
                  <td>
                    {i.hasFeedback ? '✅ Submitted' :
                      <Link to={`/feedback/${i.id}`} className="btn btn-sm btn-primary">Write Feedback</Link>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
