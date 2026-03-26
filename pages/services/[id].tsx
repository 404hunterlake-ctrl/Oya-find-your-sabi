import type { NextPage } from 'next';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const ServiceDetailsPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      if (typeof id !== 'string') return;
      const res = await fetch(`/api/services`);
      const services = await res.json();
      const service = services.find((s: any) => s.id === id);
      if (service) {
        setService(service);
      }
      setLoading(false);
    };

    fetchService();
  }, [id]);

  if (loading) return <div>Loading service...</div>;
  if (!service) return <div>Service not found</div>;

  return (
    <div>
      <h1>{service.name}</h1>
      <p>{service.description}</p>
      <p>Price: ₦{service.price}</p>
      <p>Duration: {service.duration}</p>
      <p>Location: {service.location}</p>
      <Link href={`/book?serviceId=${service.id}`}>
        <a style={{ background: '#0070f3', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '4px' }}>
          Book Now
        </a>
      </Link>
    </div>
  );
};

export default ServiceDetailsPage;