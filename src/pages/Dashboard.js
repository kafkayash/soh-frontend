import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Lottie from 'lottie-react';
import evAnimation from '../assets/ev.json';
import './Dashboard.css';

function Dashboard() {
    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="dashboard-layout">
        <Sidebar />
        <div className="page-content">
        <main className="main-content">
        <h1>Welcome to the EV Battery Dashboard 🔋</h1>
        <p className="text-muted">
        Use the sidebar to explore SOH predictions, health indicators, and charge/discharge graphs.
        </p>

        <div className="ev-loop-animation">
        <Lottie animationData={evAnimation} loop={true} />
        </div>

        <button className="btn logout-btn mt-4" onClick={handleLogout}>
        🚪 Logout
        </button>
        </main>
        </div>
        </div>
    );
}

export default Dashboard;
