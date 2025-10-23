const mongoose = require('mongoose');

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
        enum: ['pending', 'achieved', 'failed'],
        default: 'pending',
    },
}, { timestamps: true });

const HealthGoal = mongoose.model('HealthGoal', healthGoalSchema);

module.exports = HealthGoal;