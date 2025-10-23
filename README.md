# CCEP MACH Microservice Exercise



## Phoolan

**Phoolan:** ______Phoolan_____________


## This Project - Health Goal Microservice

Resource definition
- Resource: `health goal`
- Fields:
  - `id` (integer): unique identifier assigned by the service
  - `title` (string, required): short name for the goal (3-100 chars)
  - `description` (string, required): longer description (5-1000 chars)
  - `status` (string, required): one of `in-progress`, `completed`, `not-started`

This repository contains two services:
- `backend/` — Node.js + Express microservice that implements a simple in-memory store and REST API for health goals.
- `frontend/` — React (Create React App) UI used to create, edit, list and delete health goals.

## Documentation

### Setup
Backend (from repo root):
```bash
cd backend
npm install
cp .env.example .env   # edit PORT or FRONTEND_ORIGIN if needed
npm start
```

Frontend (from repo root):
```bash
cd frontend
npm install
cp .env.example .env   # set REACT_APP_API_URL if backend is not at default
export NODE_OPTIONS=--openssl-legacy-provider  # only if you see OpenSSL errors with newer Node
npm start
```

Default URLs:
- Backend API base: http://localhost:5000/api
- Frontend: http://localhost:3000

### Usage
- Create a health goal: POST /api/health-goals
- List health goals: GET /api/health-goals
- Update a goal: PUT /api/health-goals/{id}
- Delete a goal: DELETE /api/health-goals/{id}

All endpoints accept and return JSON. The backend enforces input validation (required fields, lengths, allowed status values) and returns 400 with a list of validation errors when the payload is invalid.

### Design Decisions and Assumptions
- Data store: in-memory JavaScript object keyed by id. Rationale: simple, fast for a coding exercise. In production this should be backed by a persistent database (Postgres, MongoDB etc.) and the id generation should be handled by the DB.
- Validation: implemented in the backend controller and returns structured errors. This prevents invalid data from being stored and complements any frontend validation.
- Tailwind CSS: used via CDN in `frontend/public/index.html` for quick styling during development. For production, prefer build-time Tailwind integration.
- Environment-driven configuration: backend `PORT` and `FRONTEND_ORIGIN`; frontend uses `REACT_APP_API_URL` for the API base URL.

### MACH principles
- Microservices: backend and frontend are independent folders and can be deployed separately.
- API-first: all functionality is exposed via REST endpoints; frontend consumes the API.
- Cloud-native: designed to run behind a load balancer or container; environment variables control ports and origins.
- Headless: frontend is decoupled from backend; any client can consume the API.

### API Reference (summary)
- POST /api/health-goals
  - Body: { title, description, status }
  - Returns: 201 with created resource or 400 with { message: 'Validation failed', errors: [...] }
- GET /api/health-goals
  - Returns: 200 with array of health goals
- PUT /api/health-goals/{id}
  - Body: { title, description, status }
  - Returns: 200 with updated resource or 400/404
- DELETE /api/health-goals/{id}
  - Returns: 204 on success or 400/404

### Testing
- Backend: basic unit tests can be run with `npm test` in `backend` (if tests are present). The project includes a tests directory for the backend controller; run:
```bash
cd backend
npm install
npm test
```

If tests are not yet present, add Jest + supertest and create simple coverage around create/update validation and status codes.

### Diagram
See `docs/architecture.md` for a brief Mermaid diagram showing how this microservice fits into a MACH ecosystem.

---
If you'd like, I can: add automated tests for the validation rules, convert backend validation to express-validator middleware, or add Dockerfiles and a docker-compose for local deployment. Tell me which you'd prefer next.
