import axios from 'axios';

// ✅ Create centralized Axios instance with baseURL
const API = axios.create({
    baseURL: 'http://localhost:5000', // Flask backend base
});

// ✅ Export individual API calls

// SOH Prediction
export const fetchSOHPrediction = async (cycle) => {
    const res = await API.get(`/api/soh/predict?cycle=${cycle}`);
    return res.data;
};

// Health Indicators
export const fetchHealthIndicators = async (cycle, battery = "B0005") => {
    const res = await API.get(`/api/indicators?cycle=${cycle}&battery_id=${battery}`);
    return res.data;
};

// Charge Cycle Data
export const fetchChargeCycles = async (limit) => {
    const res = await API.get(`/api/cycles/charge?limit=${limit}`);
    return res.data;
};

// Discharge Cycle Data
export const fetchDischargeCycles = async (limit) => {
    const res = await API.get(`/api/cycles/discharge?limit=${limit}`);
    return res.data;
};
