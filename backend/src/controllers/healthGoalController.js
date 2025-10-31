class HealthGoalController {
    constructor() {
        this.healthGoals = {};
        this.currentId = 1;
    }




    // Create a new health goal
    createHealthGoal(req, res) {
        try {
            const { title, description, status } = req.body;
            const newHealthGoal = {
                id: this.currentId,
                title,
                description,
                status
            };
            this.healthGoals[this.currentId] = newHealthGoal;
            this.currentId += 1;
            // Set Location header for created resource
            res.location(`/api/health-goals/${newHealthGoal.id}`);
            return res.status(201).json(newHealthGoal);
        } catch (error) {
            // eslint-disable-next-line no-console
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
        try {
            const { id } = req.params;
            const { title, description, status } = req.body;
            const goalId = parseInt(id, 10);

            if (Number.isNaN(goalId) || goalId <= 0) {
                return res.status(400).json({ message: 'Invalid id parameter' });
            }

            if (!this.healthGoals[goalId]) {
                return res.status(404).json({ message: 'Health goal not found' });
            }

            // Input is validated by middleware; proceed with update.

            this.healthGoals[goalId] = {
                id: goalId,
                title,
                description,
                status
            };

            return res.status(200).json(this.healthGoals[goalId]);
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Error updating health goal:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    // Delete a health goal
    deleteHealthGoal(req, res) {
        try {
            const { id } = req.params;
            const goalId = parseInt(id, 10);

            if (Number.isNaN(goalId) || goalId <= 0) {
                return res.status(400).json({ message: 'Invalid id parameter' });
            }

            if (!this.healthGoals[goalId]) {
                return res.status(404).json({ message: 'Health goal not found' });
            }
            delete this.healthGoals[goalId];
            return res.status(204).send();
        } catch (error) {
            // eslint-disable-next-line no-console
            console.error('Error deleting health goal:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }
}

module.exports = HealthGoalController;
