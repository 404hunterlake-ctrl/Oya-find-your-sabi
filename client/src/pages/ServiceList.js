import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './ServiceList.css';

const ServiceList = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        let url = '/services';
        if (category) {
          url = `/services/category/${category}`;
        }
        const res = await api.get(url);
        setServices(res.data);
      } catch (err) {
        setError('Failed to load services');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [category]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    // In a real app, you might debounce this and filter on the backend.
    // For now, we'll filter on the frontend.
  };

  const filteredServices = services.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(search.toLowerCase()) ||
                          service.description.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="service-list-container">
      <header className="service-list-header">
        <h1>Find Services</h1>
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search services..."
            value={search}
            onChange={handleSearch}
          />
          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            <option value="Home Services">Home Services</option>
            <option value="Beauty & Wellness">Beauty & Wellness</option>
            <option value="Tech & Gadgets">Tech & Gadgets</option>
            <option value="Events & Entertainment">Events & Entertainment</option>
            <option value="Professional Services">Professional Services</option>
            <option value="Transport & Delivery">Transport & Delivery</option>
          </select>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading services...</div>
      ) : (
        <div className="services-grid">
          {filteredServices.length > 0 ? (
            filteredServices.map(service => (
              <Link key={service._id} to={`/services/${service._id}`} className="service-card">
                <div className="service-card-content">
                  <h3>{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <div className="service-details">
                    <span className="service-category">{service.category}</span>
                    <span className="service-price">₦{service.price}</span>
                    <span className="service-rating">
                      ⭐ {service.averageRating || 0} ({service.reviewCount || 0})
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="no-services">No services found matching your criteria.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ServiceList;