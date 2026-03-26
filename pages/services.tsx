import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Service, ServiceFilters } from '@/types';
import ServiceCard from '@/components/ServiceCard';
import { useAuth } from '@/context/AuthContext';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [filters, setFilters] = useState<ServiceFilters>({});
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const { user } = useAuth();

  // Initialize filters from query params
  useEffect(() => {
    const queryFilters: ServiceFilters = {};
    if (router.query.location) queryFilters.location = router.query.location as string;
    if (router.query.category) queryFilters.category = router.query.category as string;
    if (router.query.search) queryFilters.search = router.query.search as string;
    setFilters(queryFilters);
  }, [router.query]);

  // Fetch services based on filters
  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (filters.location) queryParams.append('location', filters.location);
        if (filters.category) queryParams.append('category', filters.category);
        if (filters.search) queryParams.append('search', filters.search);

        const response = await fetch(`/api/services?${queryParams.toString()}`);
        const data: Service[] = await response.json();
        setServices(data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [filters]);

  // Handle filter changes
  const handleFilterChange = (newFilters: ServiceFilters) => {
    setFilters(newFilters);
    // Update URL without page reload
    const params = new URLSearchParams();
    if (newFilters.location) params.set('location', newFilters.location);
    if (newFilters.category) params.set('category', newFilters.category);
    if (newFilters.search) params.set('search', newFilters.search);
    router.push(`/services?${params.toString()}`, undefined, { shallow: true });
  };

  // Redirect to login if not authenticated
  if (!user) {
    // In a real app, you would redirect to login page
    // For this example, we'll show a message
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-4">Please log in to view services</h2>
          <p className="text-gray-600 mb-6">
            You need to be logged in to browse and book services on Oya.
          </p>
          {/* In a real app, this would be a link to your login page */}
          <button 
            onClick={() => {/* router.push('/login'); */}}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded"
          >
            Log In
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-800">Find Your Sabi</h1>
          <p className="mt-2 text-gray-600">Discover skilled professionals across Nigeria</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Location Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <select
                value={filters.location || ''}
                onChange={(e) => {
                  handleFilterChange({
                    ...filters,
                    location: e.target.value || undefined,
                  });
                }}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              >
                <option value="">All Locations</option>
                <option value="Lagos">Lagos</option>
                <option value="Abuja">Abuja</option>
                <option value="Port Harcourt">Port Harcourt</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Type
              </label>
              <select
                value={filters.category || ''}
                onChange={(e) => {
                  handleFilterChange({
                    ...filters,
                    category: e.target.value || undefined,
                  });
                }}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
              >
                <option value="">All Categories</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical">Electrical</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Design">Design</option>
                <option value="Fitness">Fitness</option>
                <option value="Beauty">Beauty</option>
              </select>
            </div>

            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search Services
              </label>
              <div className="relative mt-1">
                <input
                  type="text"
                  value={filters.search || ''}
                  onChange={(e) => {
                    handleFilterChange({
                      ...filters,
                      search: e.target.value || undefined,
                    });
                  }}
                  placeholder="Search by title, description, or category"
                  className="block w-full pl-10 pr-3 py-2 text-base border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                />
                <div className="absolute left-3 top-0 bottom-0 flex items-center pointer-events-none text-gray-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Reset Filters Button */}
            <div className="flex items-end">
              <button
                onClick={() => handleFilterChange({})}
                className="mt-8 text-sm font-medium text-orange-500 hover:text-orange-600"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.length > 0 ? (
            services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500">No services found matching your filters.</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Oya - Find Your Sabi. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}