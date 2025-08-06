import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Sidebar from '../components/Sidebar';
import './CyclePlots.css';

import { fetchChargeCycles, fetchDischargeCycles } from '../services/api'; // ✅ centralized API

function CyclePlots() {
    const [cycleLimit, setCycleLimit] = useState('');
    const [chargeData, setChargeData] = useState([]);
    const [dischargeData, setDischargeData] = useState([]);

    const fetchData = async () => {
        try {
            const charge = await fetchChargeCycles(cycleLimit);
            const discharge = await fetchDischargeCycles(cycleLimit);

            setChargeData(charge);
            setDischargeData(discharge);
        } catch (error) {
            console.error("API error:", error);
        }
    };

    return (
        <div className="dashboard-layout">
        <Sidebar />
        <main className="main-content">
        <h2>Cycle Data Viewer</h2>

        <div className="input-group mb-4" style={{ maxWidth: '400px' }}>
        <input
        type="number"
        className="form-control"
        placeholder="Enter number of cycles"
        value={cycleLimit}
        onChange={(e) => setCycleLimit(e.target.value)}
        />
        <button className="btn btn-primary" onClick={fetchData}>Fetch Data</button>
        </div>

        <h4>Charge Cycle - Voltage vs Cycle</h4>
        <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chargeData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="cycle" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="voltage" stroke="#ff7675" />
        </LineChart>
        </ResponsiveContainer>

        <h4 className="mt-5">Discharge Cycle - Temperature vs Cycle</h4>
        <ResponsiveContainer width="100%" height={300}>
        <LineChart data={dischargeData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="cycle" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="temperature" stroke="#00cec9" />
        </LineChart>
        </ResponsiveContainer>
        </main>
        </div>
    );
}

export default CyclePlots;


