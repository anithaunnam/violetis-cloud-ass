# Violetis® Cloud – Java Full Stack (Angular + Spring Boot)

This is a complete reference implementation for the Violetis Cloud landing page and core modules.

## What’s included
- **Backend:** Spring Boot 3 (JWT auth, pricing, prompt echo, admin metrics)
- **Frontend:** Angular 17 standalone components + Angular Material
- **Responsive UI** matching the provided PDF design
- **Reactive Form** for prompt input
- **Interceptor** to attach JWT
- **CORS** pre-configured for `http://localhost:4200`

## Quick Start

### 1) Backend
```bash
cd backend
./mvnw spring-boot:run   # or: mvn spring-boot:run
```
Server runs at `http://localhost:8080`.

Optional: obtain a token (not strictly required for public endpoints).
```bash
curl -X POST http://localhost:8080/api/auth/login -H "Content-Type: application/json" -d '{"username":"dev","password":"dev","role":"Developer"}'
# Save "token" from response to localStorage in browser console:
# localStorage.setItem('token','<TOKEN>')
```

### 2) Frontend
```bash
cd frontend
npm install
npm start
```
App runs at `http://localhost:4200`.

- Landing page loads pricing from `/api/pricing`.
- Prompt form posts to `/api/prompt/test`.
- Dashboard (`/dashboard`) fetches sample metrics from `/api/admin/metrics` (requires token).

## Notes
- JWT secret is for demo only (see `application.properties`).
- Pricing values & copy mirror the PDF content for evaluation.
- Adjust styles in `src/styles.scss` to refine visual match.
