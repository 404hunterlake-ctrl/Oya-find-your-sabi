import { getCurrentUser } from '@/lib/auth';
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = getCurrentUser(token);
    
    if (!user) {
      router.push('/');
      return;
    }
    
    // Redirect based on user type
    if (user.type === 'client') {
      router.push('/client/dashboard');
    } else if (user.type === 'sabi') {
      router.push('/sabi/dashboard');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Loading dashboard...
        </h2>
        <p className="text-gray-600">
          Redirecting to your dashboard based on your account type.
        </p>
      </div>
    </div>
  );
}