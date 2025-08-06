import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
    const navigate = useNavigate();

    return (
        <aside className="sidebar">
        <h3 className="brand">⚡ EV SOH</h3>
        <ul className="nav-links">
        <li onClick={() => navigate('/dashboard')}>🏠 Dashboard</li>
        <li onClick={() => navigate('/soh')}>📈 SOH Prediction</li>
        <li onClick={() => navigate('/indicators')}>💡 Health Indicators</li>
        <li onClick={() => navigate('/cycles')}>🔁 Cycle Plots</li>
        </ul>
        </aside>
    );
}

export default Sidebar;
