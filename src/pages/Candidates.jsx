import { useEffect, useState } from 'react'
import {
  listCandidates, createCandidate, updateCandidateStatus,
  deleteCandidate, uploadResume, downloadResumeUrl
} from '../api/client.js'

const STATUSES = ['NEW','SCREENED','SHORTLISTED','SCHEDULED','REJECTED','HIRED']

export default function Candidates() {
  const [list, setList] = useState([])
  const [form, setForm] = useState({
    name: '', email: '', phone: '', position: '', yearsExperience: '', notes: ''
  })
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')

  const reload = () =>
    listCandidates().then(setList).catch(e => setErr(e.response?.data?.error || 'Load failed'))

  useEffect(() => { reload() }, [])

  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    try {
      await createCandidate({
        ...form,
        yearsExperience: form.yearsExperience === '' ? null : Number(form.yearsExperience)
      })
      setMsg('Candidate created')
      setForm({ name: '', email: '', phone: '', position: '', yearsExperience: '', notes: '' })
      reload()
    } catch (e) {
      setErr(e.response?.data?.error || 'Create failed')
    }
  }

  const changeStatus = async (id, status) => {
    try { await updateCandidateStatus(id, status); reload() }
    catch (e) { setErr(e.response?.data?.error || 'Update failed') }
  }

  const onUpload = async (id, file) => {
    if (!file) return
    setErr(''); setMsg('')
    try { await uploadResume(id, file); setMsg('Resume uploaded'); reload() }
    catch (e) { setErr(e.response?.data?.error || 'Upload failed') }
  }

  const remove = async (id) => {
    if (!confirm('Delete this candidate?')) return
    try { await deleteCandidate(id); reload() }
    catch (e) { setErr(e.response?.data?.error || 'Delete failed') }
  }

  return (
    <div className="container">
      <h1>Candidates</h1>
      {err && <div className="error">{err}</div>}
      {msg && <div className="success">{msg}</div>}

      <div className="card">
        <h2>Add New Candidate</h2>
        <form onSubmit={submit}>
          <div className="row">
            <div className="form-group">
              <label>Name *</label>
              <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
          <div className="row">
            <div className="form-group">
              <label>Position</label>
              <input value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" min="0" max="50"
                value={form.yearsExperience}
                onChange={e => setForm({ ...form, yearsExperience: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary">Create Candidate</button>
        </form>
      </div>

      <div className="card">
        <h2>All Candidates</h2>
        {list.length === 0 ? <p className="muted">No candidates yet.</p> : (
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Position</th><th>Exp</th>
                <th>Status</th><th>Resume</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.position || '—'}</td>
                  <td>{c.yearsExperience ?? '—'}</td>
                  <td>
                    <select value={c.status} onChange={e => changeStatus(c.id, e.target.value)}>
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    {c.hasResume ? (
                      <a href={downloadResumeUrl(c.id)} target="_blank" rel="noreferrer">📄 {c.resumeFilename}</a>
                    ) : (
                      <label className="btn btn-sm btn-secondary" style={{ cursor: 'pointer' }}>
                        Upload
                        <input type="file" hidden accept=".pdf,.doc,.docx"
                          onChange={e => onUpload(c.id, e.target.files[0])} />
                      </label>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(c.id)}>Delete</button>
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
