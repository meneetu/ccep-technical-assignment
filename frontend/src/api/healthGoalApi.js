import axios from 'axios';

// Vite exposes environment variables via import.meta.env for variables prefixed with VITE_
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/health-goals';

export const createHealthGoal = async (healthGoal) => {
    try {
        const response = await axios.post(API_URL, healthGoal);
        return response.data;
    } catch (error) {
        // Normalize error so callers get a consistent object or message
        if (error.response && error.response.data) throw error.response.data;
        if (error.message) throw { message: error.message };
        throw error;
    }
};

export const fetchHealthGoals = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) throw error.response.data;
        if (error.message) throw { message: error.message };
        throw error;
    }
};

export const updateHealthGoal = async (id, healthGoal) => {
    try {
        const response = await axios.put(`${API_URL}/${id}`, healthGoal);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) throw error.response.data;
        if (error.message) throw { message: error.message };
        throw error;
    }
};

export const deleteHealthGoal = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) throw error.response.data;
        if (error.message) throw { message: error.message };
        throw error;
    }
};
