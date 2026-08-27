import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import './styles/index.css';

const AppRoutes = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              💰 Investment Task App
            </Link>

            {isAuthenticated ? (
              <div className="nav-menu">
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                <Link to="/tasks" className="nav-link">Tasks</Link>
                <span className="user-info">{user?.firstName}</span>
                <button onClick={logout} className="logout-btn">Logout</button>
              </div>
            ) : (
              <div className="nav-menu">
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="nav-link register-link">Register</Link>
              </div>
            )}
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} />} />
            <Route path="/tasks" element={<ProtectedRoute element={<Tasks />} />} />
            <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 Investment Task App. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
