# CCEP MACH Microservice Exercise



## Phoolan

**Phoolan:** ___________________


---


## Objective
Design and implement a simple microservice that adheres to **MACH architecture principles**:
- **Microservices**: Independently deployable services.
- **API-first**: All functionality exposed via APIs.
- **Cloud-native**: Designed for cloud environments.
- **Headless**: Decoupled frontend and backend.

The microservice should expose a RESTful API to manage a resource (for example, a **health goal** for consumers).

---

## Requirements


### 1. Design the Microservice
- Define the resource your service will manage (e.g., health goals, user profiles, tasks). For example, you may choose to manage a `health goal` resource.
- Create a **brief architectural diagram** showing how your service fits into a MACH ecosystem and potential interactions with other services.  
  > You may use Mermaid.js, draw.io, or any tool of your choice. Include the diagram (or link) in your repo, preferably in a `/docs` folder or directly in the README.


### 2. Implement the Microservice
- Choose a programming language and framework:
  - **Java** (Spring Boot)
  - **Python** (Flask or FastAPI)
  - **JavaScript/TypeScript** (Node.js with Express or NestJS)
- Implement a RESTful API with endpoints for:
  - `POST /resource` → Create a new resource
  - `GET /resource` → Retrieve all resources
  - `PUT /resource/{id}` → Update a resource
  - `DELETE /resource/{id}` → Delete a resource
- Include:
  - Input validation
  - Error handling


### 3. Documentation
Add clear documentation in your repo that explains:
- How to set up and run the service locally (use code blocks for commands).
- The design choices you made, including any assumptions.
- How your service adheres to MACH principles.

**Recommended Documentation Structure:**
- Setup
- Usage
- Design Decisions
- MACH Principles
- API Reference
- Testing


### 4. Testing
- Write **unit tests** for your API endpoints.  
- Provide instructions on how to run the tests.  


### 5. Optional Enhancements 
- Cloud deployment instructions (AWS, Azure, GCP).  
- Simple frontend interface (e.g., React) to interact with the API. 
- Infrastructure as Code (Terraform) for provisioning.
- Briefly describe your approach to automated testing and deployment (CI/CD).


## Deliverables
- Working microservice in your chosen language/framework.  
- README documenting design and setup.  
- Unit tests.  
- Optional: diagrams, deployment/config files, frontend.  

---


## Getting Started
- [ ] Fork this repository (`ccep-mach-microservice-exercise`) into your own GitHub account
- [ ] Fill in your name at the top of this README under *Phoolan*
- [ ] Implement your solution in the forked repository
- [ ] Update the README with your instructions and design notes
- [ ] Share the link to your completed repository

---


## Candidate Note on Evaluation
Submissions will be evaluated on correctness, code quality, documentation clarity, adherence to MACH principles, and test coverage.

---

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
