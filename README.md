# interview-platform-frontend

React 18 + Vite + axios + react-router. Role-based UI (Admin, Interviewer).

## Dev
```bash
npm install
npm run dev     # http://localhost:3000, proxies /api -> http://localhost:8080
```

## Build + Docker
```bash
npm run build
docker build -t interview-ui:latest .
docker run -p 8080:80 interview-ui:latest
```

Image uses nginx. Nginx proxies `/api` to `http://api-gateway:8080` (service discovery via K8s DNS).

## CI/CD
`Jenkinsfile` → `@Library('shlib-fe@main')` → `frontendPipeline(...)`.

## Pages
- `/login` — JWT auth
- `/admin` — admin dashboard + stats
- `/candidates` — CRUD + resume upload/download
- `/schedule` — schedule interview (cross-service call)
- `/interviewer` — assigned interviews, past/upcoming
- `/feedback/:id` — submit feedback

Role gating via `RequireAuth` wrapper.
