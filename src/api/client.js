import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.clear()
      if (window.location.pathname !== '/login') window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api

// Auth
export const login = (username, password) =>
  api.post('/auth/login', { username, password }).then(r => r.data)

export const listInterviewers = () =>
  api.get('/auth/users?role=INTERVIEWER').then(r => r.data)

// Candidates
export const listCandidates = () => api.get('/candidates').then(r => r.data)
export const getCandidate = id => api.get(`/candidates/${id}`).then(r => r.data)
export const createCandidate = data => api.post('/candidates', data).then(r => r.data)
export const updateCandidateStatus = (id, status) =>
  api.patch(`/candidates/${id}/status`, { status }).then(r => r.data)
export const deleteCandidate = id => api.delete(`/candidates/${id}`)

export const uploadResume = (id, file) => {
  const fd = new FormData()
  fd.append('file', file)
  return api.post(`/candidates/${id}/resume`, fd, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(r => r.data)
}

export const downloadResumeUrl = id => `/api/candidates/${id}/resume`

// Interviews
export const listInterviews = () => api.get('/interviews').then(r => r.data)
export const scheduleInterview = data => api.post('/interviews', data).then(r => r.data)
export const getInterview = id => api.get(`/interviews/${id}`).then(r => r.data)
export const updateInterviewStatus = (id, status) =>
  api.patch(`/interviews/${id}/status`, { status }).then(r => r.data)
export const submitFeedback = (id, data) =>
  api.post(`/interviews/${id}/feedback`, data).then(r => r.data)
export const getFeedback = id => api.get(`/interviews/${id}/feedback`).then(r => r.data)
