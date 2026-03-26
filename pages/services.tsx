import type { NextPage } from 'next';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const ServicesPage: NextPage = () => {
  const [services, setServices] = useState<Array<any>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      const res = await fetch('/api/services');
      const data = await res.json();
      setServices(data);
      setLoading(false);
    };

    fetchServices();
  }, []);

  if (loading) return <div>Loading services...</div>;

  return (
    <div>
      <h1>Our Services</h1>
      <div>
        {services.map((service: any) => (
          <div key={service.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h2>{service.name}</h2>
            <p>{service.description}</p>
            <p>Price: ₦{service.price}</p>
            <p>Duration: {service.duration}</p>
            <p>Location: {service.location}</p>
            <Link href={`/book?serviceId=${service.id}`}>
              <a style={{ background: '#0070f3', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '4px', display: 'inline-block', marginTop: '10px' }}>
                Book
              </a>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;