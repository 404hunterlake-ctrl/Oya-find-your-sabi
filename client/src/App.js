import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ServiceList from './pages/ServiceList';
import ServiceDetail from './pages/ServiceDetail';
import Booking from './pages/Booking';
import Profile from './pages/Profile';
import { useAuth } from './context/AuthContext';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              user ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/services"
            element={
              user ? (
                <ServiceList />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/services/:id"
            element={
              user ? (
                <ServiceDetail />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/booking/:serviceId"
            element={
              user ? (
                <Booking />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/profile"
            element={
              user ? (
                <Profile />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          {/* Redirect to home if no match */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
