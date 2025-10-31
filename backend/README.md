
Backend for Health Goals microservice.

Quick start

1. cd backend
2. npm install
3. copy `.env.example` to `.env` and edit if needed
4. npm start

Run tests

	npm test

API will be available at http://localhost:5000/api/health-goals (change PORT in .env)

Main environment variables (see `.env.example`)
- PORT: port to run the backend (default 5000)
- FRONTEND_ORIGIN: origin to allow CORS (default http://localhost:3000)
- RATE_LIMIT_WINDOW_MS / RATE_LIMIT_MAX: rate limiting config
