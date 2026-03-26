import type { NextApiRequest, NextApiResponse } from 'next'

// Mock service data
const services = [
  {
    id: '1',
    name: 'Plumbing',
    description: 'Professional plumbing services for homes and businesses',
    image: '/images/plumbing.jpg',
    price: 5000,
    duration: '2 hours',
    location: 'Lagos',
  },
  {
    id: '2',
    name: 'Electrical Work',
    description: 'Certified electricians for installation and repair',
    image: '/images/electrical.jpg',
    price: 7000,
    duration: '3 hours',
    location: 'Abuja',
  },
  {
    id: '3',
    name: 'Cleaning',
    description: 'Deep cleaning services for residential and commercial spaces',
    image: '/images/cleaning.jpg',
    price: 3000,
    duration: '4 hours',
    location: 'Port Harcourt',
  },
]

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json(services)
  } else {
    res.setHeader('Allow', ['GET'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}