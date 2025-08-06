import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SOHPrediction from './pages/SOHPrediction';
import HealthIndicators from './pages/HealthIndicators';
import CyclePlots from './pages/CyclePlots';

function App() {
  return (
    <AuthProvider>
    <Router>
    <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/soh" element={<ProtectedRoute><SOHPrediction /></ProtectedRoute>} />
    <Route path="/indicators" element={<ProtectedRoute><HealthIndicators /></ProtectedRoute>} />
    <Route path="/cycles" element={<ProtectedRoute><CyclePlots /></ProtectedRoute>} />
    </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
