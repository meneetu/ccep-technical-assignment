const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const healthGoalRoutes = require('./routes/healthGoalRoutes');

const app = express();

// Enable CORS for the frontend origin
app.use(cors({
    origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000',
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api', healthGoalRoutes);

module.exports = app;
