import type { NextPage } from 'next';
import Link from 'next/link';
import { getCurrentUser } from '../lib/auth';

const HomePage: NextPage = () => {
  const user = getCurrentUser();

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1>Welcome to Oya</h1>
      <p>Find your sabi. Right now.</p>
      {user ? (
        <>
          <p>Welcome, {user.name}!</p>
          <Link href="/services">
            <a>Browse Services</a>
          </Link>
          <br />
          <Link href="/api/bookings">
            <a>View My Bookings</a>
          </Link>
          <br />
          <button onClick={() => {
            // Mock logout
            localStorage.removeItem('user');
            window.location.reload();
          }}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link href="/login">
            <a>Login to get started</a>
          </Link>
        </>
      )}
    </div>
  );
};

export default HomePage;