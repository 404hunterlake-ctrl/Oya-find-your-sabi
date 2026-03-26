import type { NextApiRequest, NextApiResponse } from 'next';
import { Service } from '@/types';

const services: Service[] = [
  {
    id: '1',
    title: 'Plumbing Services',
    description: 'Expert plumbing solutions for homes and businesses',
    category: 'Plumbing',
    location: 'Lagos',
    price: 5000,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-5968f3bf80e6?w=400',
  },
  {
    id: '2',
    title: 'Electrical Repairs',
    description: 'Certified electricians for installations and repairs',
    category: 'Electrical',
    location: 'Abuja',
    price: 7500,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1581091887546-51b3a645707c?w=400',
  },
  {
    id: '3',
    title: 'Home Cleaning',
    description: 'Professional deep cleaning services',
    category: 'Cleaning',
    location: 'Port Harcourt',
    price: 3000,
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1580915500936-1121d8ebe4f8?w=400',
  },
  {
    id: '4',
    title: 'Interior Design',
    description: 'Creative interior design and decoration',
    category: 'Design',
    location: 'Lagos',
    price: 15000,
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400',
  },
  {
    id: '5',
    title: 'Fitness Training',
    description: 'Personal fitness and workout training',
    category: 'Fitness',
    location: 'Abuja',
    price: 5000,
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
  },
  {
    id: '6',
    title: 'Makeup Artistry',
    description: 'Professional makeup for events and occasions',
    category: 'Beauty',
    location: 'Lagos',
    price: 8000,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1556228720-22c2d6211d2e?w=400',
  },
];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Service[]>
) {
  const { location, category, search } = req.query;

  let filtered = services;

  if (location && typeof location === 'string') {
    filtered = filtered.filter(service =>
      service.location.toLowerCase().includes(location.toLowerCase())
    );
  }

  if (category && typeof category === 'string') {
    filtered = filtered.filter(
      service => service.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search && typeof search === 'string') {
    const searchTerm = search.toLowerCase();
    filtered = filtered.filter(
      service =>
        service.title.toLowerCase().includes(searchTerm) ||
        service.description.toLowerCase().includes(searchTerm) ||
        service.category.toLowerCase().includes(searchTerm)
    );
  }

  res.status(200).json(filtered);
}