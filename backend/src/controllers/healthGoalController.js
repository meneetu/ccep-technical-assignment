class HealthGoalController {
    constructor() {
        this.healthGoals = {};
        this.currentId = 1;
    }


   //handle validation
    validateHealthGoalPayload(payload) {
        const errors = [];
        const allowedStatuses = ['in-progress', 'completed', 'not-started'];

        if (!payload || typeof payload !== 'object') {
            errors.push('Invalid payload');
            return errors;
        }

        const { title, description, status } = payload;

        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            errors.push('Title is required');
        }

        if (!description || typeof description !== 'string' || description.trim().length === 0) {
            errors.push('Description is required');
        }

        if (!status || typeof status !== 'string' || status.trim().length === 0) {
            errors.push('Status is required');
        } else if (!allowedStatuses.includes(status)) {
            errors.push('Invalid status');
        }

        return errors;
    }

    // Create a new health goal
    createHealthGoal(req, res) {
        try {
         const { title, description, status } = req.body;
        const validationErrors = this.validateHealthGoalPayload({ title, description, status });
        if (validationErrors.length > 0) {
            return res.status(400).json({ message: 'Validation failed', errors: validationErrors });
        }
        const newHealthGoal = {
            id: this.currentId,
            title,
            description,
            status
        };
        this.healthGoals[this.currentId] = newHealthGoal;
        this.currentId += 1;
        console.log('Created health goal:', newHealthGoal);
        return res.status(201).json(newHealthGoal);
        } catch (error) {
            console.error('Error creating health goal:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
       
    }

    // Get all health goals
    getAllHealthGoals(req, res) {
        return res.status(200).json(Object.values(this.healthGoals));
    }


    // Update an existing health goal
    updateHealthGoal(req, res) {
        const { id } = req.params;
        const { title, description, status } = req.body;
        const goalId = parseInt(id, 10);

        if (Number.isNaN(goalId) || goalId <= 0) {
            return res.status(400).json({ message: 'Invalid id parameter' });
        }

        if (!this.healthGoals[goalId]) {
            return res.status(404).json({ message: 'Health goal not found' });
        }

        const validationErrors = this.validateHealthGoalPayload({ title, description, status });
        if (validationErrors.length > 0) {
            return res.status(400).json({ message: 'Validation failed', errors: validationErrors });
        }

        this.healthGoals[goalId] = {
            id: goalId,
            title,
            description,
            status
        };

        return res.status(200).json(this.healthGoals[goalId]);
    }

    // Delete a health goal
    deleteHealthGoal(req, res) {
        const { id } = req.params;
        const goalId = parseInt(id);

        if (Number.isNaN(goalId) || goalId <= 0) {
            return res.status(400).json({ message: 'Invalid id parameter' });
        }

        if (!this.healthGoals[goalId]) {
            return res.status(404).json({ message: 'Health goal not found' });
        }

        delete this.healthGoals[goalId];
        return res.status(204).send();
    }
}

module.exports = HealthGoalController;
