const express = require('express');
const HealthGoalController = require('../controllers/healthGoalController');
const { validateCreateOrUpdate, validateIdParam } = require('../middleware/healthGoalValidation');

const router = express.Router();
const healthGoalController = new HealthGoalController();

router.post('/health-goals', validateCreateOrUpdate, healthGoalController.createHealthGoal.bind(healthGoalController));
router.get('/health-goals', healthGoalController.getAllHealthGoals.bind(healthGoalController));
router.put('/health-goals/:id', validateIdParam, validateCreateOrUpdate, healthGoalController.updateHealthGoal.bind(healthGoalController));
router.delete('/health-goals/:id', validateIdParam, healthGoalController.deleteHealthGoal.bind(healthGoalController));

module.exports = router;
