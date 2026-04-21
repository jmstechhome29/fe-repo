import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listCandidates, listInterviewers, scheduleInterview } from '../api/client.js'

const ROUNDS = ['SCREENING','TECHNICAL','SYSTEM_DESIGN','BEHAVIORAL','MANAGERIAL','HR']

export default function ScheduleInterview() {
  const [candidates, setCandidates] = useState([])
  const [interviewers, setInterviewers] = useState([])
  const [form, setForm] = useState({
    candidateId: '', interviewerId: '', scheduledAt: '',
    durationMinutes: 60, roundType: 'TECHNICAL', position: '', meetingLink: ''
  })
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')
  const nav = useNavigate()

  useEffect(() => {
    Promise.all([listCandidates(), listInterviewers()])
      .then(([c, i]) => { setCandidates(c); setInterviewers(i) })
      .catch(e => setErr(e.response?.data?.error || 'Failed to load'))
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    try {
      const payload = {
        ...form,
        candidateId: Number(form.candidateId),
        interviewerId: Number(form.interviewerId),
        durationMinutes: Number(form.durationMinutes),
        scheduledAt: new Date(form.scheduledAt).toISOString()
      }
      await scheduleInterview(payload)
      setMsg('Interview scheduled!')
      setTimeout(() => nav('/admin'), 800)
    } catch (e) {
      setErr(e.response?.data?.error || 'Schedule failed')
    }
  }

  return (
    <div className="container">
      <h1>Schedule Interview</h1>
      {err && <div className="error">{err}</div>}
      {msg && <div className="success">{msg}</div>}

      <div className="card">
        <form onSubmit={submit}>
          <div className="row">
            <div className="form-group">
              <label>Candidate *</label>
              <select required value={form.candidateId}
                onChange={e => setForm({ ...form, candidateId: e.target.value })}>
                <option value="">— select —</option>
                {candidates.map(c =>
                  <option key={c.id} value={c.id}>{c.name} ({c.email}) — {c.position || 'N/A'}</option>
                )}
              </select>
            </div>
            <div className="form-group">
              <label>Interviewer *</label>
              <select required value={form.interviewerId}
                onChange={e => setForm({ ...form, interviewerId: e.target.value })}>
                <option value="">— select —</option>
                {interviewers.map(i =>
                  <option key={i.id} value={i.id}>{i.fullName || i.username} ({i.email})</option>
                )}
              </select>
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Date & Time *</label>
              <input required type="datetime-local" value={form.scheduledAt}
                onChange={e => setForm({ ...form, scheduledAt: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Duration (min)</label>
              <input type="number" min="15" step="15" value={form.durationMinutes}
                onChange={e => setForm({ ...form, durationMinutes: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Round Type</label>
              <select value={form.roundType}
                onChange={e => setForm({ ...form, roundType: e.target.value })}>
                {ROUNDS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Position (optional override)</label>
              <input value={form.position}
                onChange={e => setForm({ ...form, position: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Meeting Link</label>
              <input type="url" placeholder="https://..." value={form.meetingLink}
                onChange={e => setForm({ ...form, meetingLink: e.target.value })} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">Schedule Interview</button>
        </form>
      </div>

      <p className="muted" style={{ textAlign: 'center' }}>
        Scheduling calls candidate-service + auth-service via REST.
        Open Jaeger after submitting to see the distributed trace.
      </p>
    </div>
  )
}
