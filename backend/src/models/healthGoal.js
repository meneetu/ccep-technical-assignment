const mongoose = require('mongoose');

// Align model's allowed statuses with the API validation rules
const allowedStatuses = ['in-progress', 'completed', 'not-started'];

const healthGoalSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: allowedStatuses,
        default: 'not-started',
    },
}, { timestamps: true });

const HealthGoal = mongoose.model('HealthGoal', healthGoalSchema);

module.exports = HealthGoal;