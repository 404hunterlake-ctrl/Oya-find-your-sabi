import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedBookings: 0,
    pendingBookings: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch user's bookings
        const bookingsRes = await api.get('/bookings');
        const bookings = bookingsRes.data;
        
        // Calculate stats
        const totalBookings = bookings.length;
        const completedBookings = bookings.filter(b => b.status === 'completed').length;
        const pendingBookings = bookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length;
        
        setStats({
          totalBookings,
          completedBookings,
          pendingBookings,
        });
        
        // Set recent bookings (most recent 5)
        setRecentBookings(
          bookings
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)
        );
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user._id]);

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <Link to="/dashboard" className="active">
          Dashboard
        </Link>
        <Link to="/services">Services</Link>
        <Link to="/profile">Profile</Link>
      </nav>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading dashboard...</div>
      ) : (
        <>
          <header className="dashboard-header">
            <h1>Welcome back, {user.name}!</h1>
            <p>Here's your overview</p>
          </header>

          <section className="stats-grid">
            <div className="stat-card">
              <h3>Total Bookings</h3>
              <p className="stat-number">{stats.totalBookings}</p>
            </div>
            <div className="stat-card">
              <h3>Completed</h3>
              <p className="stat-number">{stats.completedBookings}</p>
            </div>
            <div className="stat-card">
              <h3>Pending</h3>
              <p className="stat-number">{stats.pendingBookings}</p>
            </div>
          </section>

          <section className="recent-bookings">
            <h2>Recent Activity</h2>
            {recentBookings.length > 0 ? (
              <div className="bookings-list">
                {recentBookings.map(booking => (
                  <div key={booking._id} className="booking-item">
                    <div className="booking-info">
                      <h3>{booking.service?.title || 'Service'}</h3>
                      <p className="booking-date">
                        {new Date(booking.date).toLocaleDateString()}
                      </p>
                      <p className="booking-time">
                        {booking.timeSlot}
                      </p>
                    </div>
                    <div className="booking-status {booking.status}">
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </div>
                    <Link to={`/bookings/${booking._id}`} className="btn-view">
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-bookings">No recent bookings found.</p>
            )}
          </section>
        </>
      )}
    </div>
  );
};

export default Dashboard;