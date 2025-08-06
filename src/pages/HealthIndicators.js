import React, { useState } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import './HealthIndicators.css';
import Sidebar from '../components/Sidebar';

import { fetchHealthIndicators } from '../services/api'; // ✅ Centralized API import

function HealthIndicators() {
    const [cycle, setCycle] = useState('');
    const [his, setHIs] = useState({});
    const [error, setError] = useState('');

    const handleFetch = async () => {
        if (!cycle || isNaN(cycle)) {
            alert("Please enter a valid cycle number");
            return;
        }

        try {
            const data = await fetchHealthIndicators(cycle); // ✅ From centralized api.js
            setHIs(data);
            setError('');
        } catch (err) {
            console.error(err);
            setError("Unable to fetch indicators. Check cycle number or backend.");
            setHIs({});
        }
    };

    return (
        <div className="dashboard-layout">
        <Sidebar />
        <div className="page-content">
        <main className="main-content">
        <h2 className="text-center mb-4">Battery Health Indicators</h2>

        <div className="input-group mb-4" style={{ maxWidth: '400px' }}>
        <input
        type="number"
        className="form-control"
        placeholder="Enter cycle number"
        value={cycle}
        onChange={(e) => setCycle(e.target.value)}
        />
        <button className="btn btn-success" onClick={handleFetch}>
        Get Indicators
        </button>
        </div>

        {error && <p className="text-danger">{error}</p>}

        <div className="hi-grid">
        {Object.entries(his).map(([label, value], idx) => (
            <div className="hi-card" key={idx}>
            <CircularProgressbar
            value={value}
            text={`${value}%`}
            styles={buildStyles({
                pathColor: "#00cec9",
                trailColor: "#2d3436",
                textColor: "#2d3436",
                textSize: "16px"
            })}
            />
            <p className="mt-2 text-center">{label}</p>
            </div>
        ))}
        </div>
        </main>
        </div>
        </div>
    );
}

export default HealthIndicators;



