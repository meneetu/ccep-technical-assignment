import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/health-goals';

export const createHealthGoal = async (healthGoal) => {
    try {
        const response = await axios.post(API_URL, healthGoal);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) throw error.response.data;
        throw error;
    }
};

export const fetchHealthGoals = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const updateHealthGoal = async (id, healthGoal) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, healthGoal);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const deleteHealthGoal = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};
