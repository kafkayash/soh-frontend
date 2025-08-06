import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Login.css';

function Login() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        const success = login(username, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Invalid credentials. Try user1 / password');
        }
    };

    return (
        <div className="login-container d-flex justify-content-center align-items-center vh-100 bg-dark">
        <div className="card p-4 shadow-lg login-card animated fadeInUp">
        <h2 className="mb-4 text-center">EV SOH Dashboard Login</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleLogin}>
        <div className="mb-3">
        <label className="form-label">Username</label>
        <input type="text" className="form-control" value={username}
        onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" value={password}
        onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
        </div>
        </div>
    );
}

export default Login;
