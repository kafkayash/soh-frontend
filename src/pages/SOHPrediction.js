import React, { useState } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './SOHPrediction.css';

import Sidebar from '../components/Sidebar';
import { fetchSOHPrediction } from '../services/api'; // ✅ Centralized API

function SOHPrediction() {
    const [cycle, setCycle] = useState('');
    const [currentSOH, setCurrentSOH] = useState(null);
    const [futureSOH, setFutureSOH] = useState([]);

    const fetchSOHData = async () => {
        if (!cycle || isNaN(cycle)) {
            alert("Please enter a valid cycle number");
            return;
        }

        try {
            const { current_soh, future_soh } = await fetchSOHPrediction(cycle);
            setCurrentSOH(current_soh);
            setFutureSOH(future_soh);
        } catch (err) {
            console.error("Failed to fetch SOH:", err);
            alert("Error fetching SOH data. Check backend.");
        }
    };

    return (
        <div className="dashboard-layout">
        <Sidebar />
        <div className="page-content">
        <main className="main-content">
        <h2>Battery SOH Prediction</h2>

        <div className="input-group mb-4" style={{ maxWidth: '400px' }}>
        <input
        type="number"
        className="form-control"
        placeholder="Enter current cycle number"
        value={cycle}
        onChange={(e) => setCycle(e.target.value)}
        />
        <button className="btn btn-success" onClick={fetchSOHData}>Predict</button>
        </div>

        {currentSOH !== null && (
            <div className="soh-cards">
            <div className="soh-circle">
            <CircularProgressbar
            value={currentSOH}
            text={`${currentSOH}%`}
            styles={buildStyles({
                textColor: "#fff",
                pathColor: "#00b894",
                trailColor: "#2d3436",
                textSize: "18px",
            })}
            />
            <p>Current SOH (Cycle {cycle})</p>
            </div>

            <div className="soh-chart">
            <ResponsiveContainer width="100%" height={300}>
            <LineChart data={futureSOH}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="cycle" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line
            type="monotone"
            dataKey="soh"
            stroke="#0984e3"
            strokeWidth={2}
            />
            </LineChart>
            </ResponsiveContainer>
            <p className="text-center">Predicted SOH for Future Cycles</p>
            </div>
            </div>
        )}
        </main>
        </div>
        </div>
    );
}

export default SOHPrediction;
