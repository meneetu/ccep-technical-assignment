
Backend for Health Goals microservice. Run:

cd backend
npm install
cp .env   # edit values if needed
npm start

to run test excecute 
npm test 

API will be available at http://localhost:5000/api/health-goals

Environment variables
- PORT: port to run the backend (default 5000)
- FRONTEND_ORIGIN: origin to allow CORS (default http://localhost:3000)
