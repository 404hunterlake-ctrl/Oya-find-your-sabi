import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Oya</h1>
        <p>Find Your Sabi. Right Now.</p>
        <div className="home-actions">
          <Link to="/register" className="btn btn-primary">
            I'm a Client
          </Link>
          <Link to="/register" className="btn btn-secondary">
            I'm a Sabi
          </Link>
        </div>
      </header>

      <section className="features">
        <h2>How It Works</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>1. Search Services</h3>
            <p>Browse verified professionals across various service categories.</p>
          </div>
          <div className="feature-card">
            <h3>2. Book Instantly</h3>
            <p>Select a date, time, and book your service with ease.</p>
          </div>
          <div className="feature-card">
            <h3>3. Secure Payment</h3>
            <p>Pay securely through our escrow system until service completion.</p>
          </div>
          <div className="feature-card">
            <h3>4. Rate & Review</h3>
            <p>Leave feedback to help maintain quality and trust.</p>
          </div>
        </div>
      </section>

      <section className="categories">
        <h2>Popular Services</h2>
        <div className="categories-grid">
          <div className="category-card">
            <h3>Home Services</h3>
            <p>Cleaning, repairs, installations</p>
          </div>
          <div className="category-card">
            <h3>Beauty & Wellness</h3>
            <p>Hair, makeup, spa, fitness</p>
          </div>
          <div className="category-card">
            <h3>Tech & Gadgets</h3>
            <p>Phone repairs, computer setup</p>
          </div>
          <div className="category-card">
            <h3>Events & Entertainment</h3>
            <p>Photography, DJ, catering</p>
          </div>
          <div className="category-card">
            <h3>Professional Services</h3>
            <p>Legal, accounting, consulting</p>
          </div>
          <div className="category-card">
            <h3>Transport & Delivery</h3>
            <p>Rides, courier, logistics</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;