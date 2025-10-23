import React, { useState } from 'react';
import { createHealthGoal, updateHealthGoal } from '../api/healthGoalApi';

const HealthGoalForm = ({ onGoalCreated, editingGoal, onCancelEdit }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('in-progress');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState('');

    React.useEffect(() => {
        if (editingGoal) {
            setTitle(editingGoal.title || '');
            setDescription(editingGoal.description || '');
            setStatus(editingGoal.status || 'in-progress');
        }
    }, [editingGoal]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!title || !description) {
            setError('Title and description are required.');
            return;
        }

        const newGoal = { title, description, status };

        try {
            setSubmitting(true);
            if (editingGoal && editingGoal.id) {
                await updateHealthGoal(editingGoal.id, newGoal);
                setSuccess('Health goal updated successfully.');
            } else {
                let data = await createHealthGoal(newGoal);
                console.log('Created goal:', data);
                setSuccess('Health goal created successfully.');
            }

            onGoalCreated && onGoalCreated();
            setTitle('');
            setDescription('');
            setStatus('in-progress');
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to submit health goal. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">{editingGoal ? 'Edit Health Goal' : 'Create Health Goal'}</h2>
            {error && <p className="text-red-500 mb-2">{error}</p>}
            {success && <p className="text-green-600 mb-2">{success}</p>}
            <div className="mb-4">
                <label className="block mb-1 font-medium">Title:</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="border p-2 rounded w-full"
                />
            </div>
            <div className="mb-4">
                <label className="block mb-1 font-medium">Description:</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="border p-2 rounded w-full"
                />
            </div>
            <div className="mb-4">
                <label className="block mb-1 font-medium">Status:</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="border p-2 rounded w-full"
                >
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="not-started">Not Started</option>
                </select>
            </div>
            <div className="flex items-center gap-3">
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    disabled={submitting}
                >
                    {submitting ? 'Submitting...' : editingGoal ? 'Update' : 'Submit'}
                </button>

                {editingGoal && (
                    <button
                        type="button"
                        onClick={() => {
                            setTitle('');
                            setDescription('');
                            setStatus('in-progress');
                            onCancelEdit && onCancelEdit();
                        }}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default HealthGoalForm;
