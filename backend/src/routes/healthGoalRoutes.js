const express = require('express');
const HealthGoalController = require('../controllers/healthGoalController');
const { createOrUpdateRules, idParamRule, handleValidationErrors } = require('../middleware/healthGoalValidation');

const router = express.Router();
const healthGoalController = new HealthGoalController();

router.post('/health-goals', createOrUpdateRules, handleValidationErrors, healthGoalController.createHealthGoal.bind(healthGoalController));
router.get('/health-goals', healthGoalController.getAllHealthGoals.bind(healthGoalController));
router.put('/health-goals/:id', idParamRule, createOrUpdateRules, handleValidationErrors, healthGoalController.updateHealthGoal.bind(healthGoalController));
router.delete('/health-goals/:id', idParamRule, handleValidationErrors, healthGoalController.deleteHealthGoal.bind(healthGoalController));

module.exports = router;
