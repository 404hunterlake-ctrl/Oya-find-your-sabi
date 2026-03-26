import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import './ServiceDetail.css';

const ServiceDetail = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/services/${id}`);
        setService(res.data);
      } catch (err) {
        setError('Service not found');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [id]);

  if (!service) {
    if (loading) return <div className="loading">Loading service details...</div>;
    if (error) return <div className="error-message">{error}</div>;
  }

  return (
    <div className="service-detail-container">
      <Link to="/services" className="btn-back">
        &larr; Back to Services
      </Link>

      <div className="service-detail-content">
        <div className="service-detail-header">
          <h1>{service.title}</h1>
          <div className="service-detail-meta">
            <span className="service-detail-category">{service.category}</span>
            <span className="service-detail-price">₦{service.price}</span>
          </div>
        </div>

        {service.images && service.images.length > 0 && (
          <div className="service-images">
            {service.images.map((image, index) => (
              <img key={index} src={image} alt={`${service.title} ${index + 1}`} />
            ))}
          </div>
        )}

        <div className="service-description">
          <h2>Description</h2>
          <p>{service.description}</p>
        </div>

        <div className="service-info">
          <div className="info-item">
            <h3>Service Provider</h3>
            <p>{service.sabi?.name || 'Unknown'}</p>
          </div>
          <div className="info-item">
            <h3>Location</h3>
            <p>{service.location}</p>
          </div>
          <div className="info-item">
            <h3>Rating</h3>
            <p>
              ⭐ {service.averageRating || 0} ({service.reviewCount || 0} reviews)
            </p>
          </div>
        </div>

        <Link to={`/booking/${service._id}`} className="btn-book">
          Book This Service
        </Link>
      </div>
    </div>
  );
};

export default ServiceDetail;