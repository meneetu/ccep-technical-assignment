import React, { useEffect, useState } from 'react';
import HealthGoalForm from '../components/HealthGoalForm';
import { fetchHealthGoals, deleteHealthGoal } from '../api/healthGoalApi';

const HealthGoalsPage = () => {
    const [healthGoals, setHealthGoals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const getHealthGoals = async () => {
        setLoading(true);
        setError('');
        try {
            const goals = await fetchHealthGoals();
            console.log('Fetched health goals:', goals);
            setHealthGoals(goals);
        } catch (err) {
            console.error('Failed to fetch health goals', err);
            setError('Failed to load health goals.');
            setHealthGoals([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getHealthGoals();
    }, []);

    const [editingGoal, setEditingGoal] = useState(null);

    const handleGoalCreated = () => {
        // Refresh list after a new goal is created or updated
        setEditingGoal(null);
        getHealthGoals();
    };

    const handleEditClick = (goal) => {
        setEditingGoal(goal);
        // scroll to form on small screens
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDeleteClick = async (id) => {
        if (!window.confirm('Delete this health goal?')) return;
        try {
            await deleteHealthGoal(id);
            getHealthGoals();
        } catch (err) {
            console.error('Delete failed', err);
            alert('Failed to delete the health goal.');
        }
    };

    return (
        <div className="container">
            <h1 className="text-3xl font-bold mb-6">Health Goals</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                        <div className="sticky top-6">
                        <HealthGoalForm
                            onGoalCreated={handleGoalCreated}
                            editingGoal={editingGoal}
                            onCancelEdit={() => setEditingGoal(null)}
                        />
                    </div>
                </div>

                <div className="md:col-span-2">
                    <div className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold mb-4">Your Goals</h2>

                        {loading ? (
                            <p className="text-gray-600">Loading...</p>
                        ) : error ? (
                            <p className="text-red-500">{error}</p>
                        ) : healthGoals.length === 0 ? (
                            <p className="text-gray-600">No health goals yet.</p>
                        ) : (
                            <ul className="space-y-4">
                                {healthGoals.map(goal => (
                                    <li key={goal.id} className="p-4 border rounded flex items-start justify-between">
                                        <div>
                                            <h3 className="text-lg font-medium">{goal.title}</h3>
                                            <p className="text-gray-700">{goal.description}</p>
                                            <p className="text-sm text-gray-500 mt-2">Status: {goal.status}</p>
                                        </div>
                                        <div className="ml-4 flex-shrink-0 flex gap-2">
                                            <button
                                                onClick={() => handleEditClick(goal)}
                                                className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(goal.id)}
                                                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HealthGoalsPage;
