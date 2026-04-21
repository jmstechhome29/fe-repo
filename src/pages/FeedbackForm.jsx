import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getInterview, submitFeedback, downloadResumeUrl } from '../api/client.js'

const RECS = ['STRONG_HIRE','HIRE','NEEDS_ANOTHER_ROUND','NO_HIRE','STRONG_NO_HIRE']

export default function FeedbackForm() {
  const { id } = useParams()
  const nav = useNavigate()
  const [iv, setIv] = useState(null)
  const [form, setForm] = useState({
    rating: 3, strengths: '', weaknesses: '',
    recommendation: 'HIRE', comments: ''
  })
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getInterview(id).then(setIv).catch(e => setErr(e.response?.data?.error || 'Load failed'))
  }, [id])

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setMsg(''); setLoading(true)
    try {
      await submitFeedback(id, { ...form, rating: Number(form.rating) })
      setMsg('Feedback submitted!')
      setTimeout(() => nav('/interviewer'), 800)
    } catch (e) {
      setErr(e.response?.data?.error || 'Submit failed')
    } finally { setLoading(false) }
  }

  if (!iv) return <div className="container"><p className="muted">Loading…</p></div>

  return (
    <div className="container">
      <h1>Interview Feedback</h1>
      {err && <div className="error">{err}</div>}
      {msg && <div className="success">{msg}</div>}

      <div className="card">
        <h2>Interview Details</h2>
        <div className="row">
          <div><strong>Candidate:</strong> {iv.candidateName}</div>
          <div><strong>Position:</strong> {iv.position || '—'}</div>
          <div><strong>Round:</strong> {iv.roundType || '—'}</div>
        </div>
        <div className="row" style={{ marginTop: 8 }}>
          <div><strong>When:</strong> {new Date(iv.scheduledAt).toLocaleString()}</div>
          <div><strong>Status:</strong> <span className={`badge badge-${iv.status}`}>{iv.status}</span></div>
          <div><a href={downloadResumeUrl(iv.candidateId)} target="_blank" rel="noreferrer">📄 Download Resume</a></div>
        </div>
      </div>

      <div className="card">
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Rating (1-5) *</label>
            <select required value={form.rating}
              onChange={e => setForm({ ...form, rating: e.target.value })}>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Below Average</option>
              <option value="3">3 - Average</option>
              <option value="4">4 - Good</option>
              <option value="5">5 - Excellent</option>
            </select>
          </div>

          <div className="form-group">
            <label>Recommendation *</label>
            <select required value={form.recommendation}
              onChange={e => setForm({ ...form, recommendation: e.target.value })}>
              {RECS.map(r => <option key={r} value={r}>{r.replace(/_/g,' ')}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label>Strengths</label>
            <textarea placeholder="What did the candidate do well?"
              value={form.strengths}
              onChange={e => setForm({ ...form, strengths: e.target.value })} />
          </div>

          <div className="form-group">
            <label>Areas for Improvement</label>
            <textarea placeholder="Where could the candidate improve?"
              value={form.weaknesses}
              onChange={e => setForm({ ...form, weaknesses: e.target.value })} />
          </div>

          <div className="form-group">
            <label>Additional Comments</label>
            <textarea placeholder="Any other observations..."
              value={form.comments}
              onChange={e => setForm({ ...form, comments: e.target.value })} />
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting…' : 'Submit Feedback'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => nav('/interviewer')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
