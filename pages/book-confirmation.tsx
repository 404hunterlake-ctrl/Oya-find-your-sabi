import type { NextPage } from 'next';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getCurrentUser } from '../lib/auth';

const BookingConfirmationPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Check if user is authenticated
  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      router.push('/login');
    }
  }, [router]);

  // Fetch booking details
  useEffect(() => {
    const fetchBooking = async () => {
      if (typeof id === 'string') {
        try {
          const res = await fetch(`/api/bookings`);
          const bookings = await res.json();
          const booking = bookings.find((b: any) => b.id === id);
          if (booking) {
            setBooking(booking);
          } else {
            setError('Booking not found');
          }
        } catch (err) {
          setError('Failed to load booking details');
        } finally {
          setLoading(false);
        }
      }
    };

    fetchBooking();
  }, [id]);

  if (loading) return <div>Loading booking details...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!booking) return <div>Booking not found</div>;

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px', textAlign: 'center' }}>
      <h1>Booking Confirmed!</h1>
      <p>Your booking has been successfully created.</p>
      <div style={{ border: '1px solid #ccc', padding: '20px', margin: '20px 0', borderRadius: '4px' }}>
        <h2>Booking Details</h2>
        <p><strong>Booking ID:</strong> {booking.id}</p>
        <p><strong>Service:</strong> {/* In a real app, we'd fetch service details */} Service ID: {booking.serviceId}</p>
        <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> {booking.time}</p>
        {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}
        <p><strong>Status:</strong> {booking.status}</p>
      </div>
      <a href="/" style={{ background: '#0070f3', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '4px' }}>
        Back to Home
      </a>
    </div>
  );
};

export default BookingConfirmationPage;