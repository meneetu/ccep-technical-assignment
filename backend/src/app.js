const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const healthGoalRoutes = require('./routes/healthGoalRoutes');
const { errorHandler } = require('./middleware/errorHandler');

// Load environment variables early
require('dotenv').config();

const app = express();

// Security middlewares
app.use(helmet());

// Enable CORS for the frontend origin
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000',
}));

// Body parsing (use built-in express parsers)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic rate limiting for API endpoints
const apiLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10), // 1 minute
    max: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api', apiLimiter, healthGoalRoutes);

// Health check endpoint
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Central error handler
app.use(errorHandler);

module.exports = app;
