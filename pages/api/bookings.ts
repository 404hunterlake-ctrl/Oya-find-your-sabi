import type { NextApiRequest, NextApiResponse } from 'next'

// Mock booking data
let bookings: Array<any> = []

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    // Fetch bookings for the current user (mock)
    const userId = 'current-user-id' // In a real app, this would come from auth
    const userBookings = bookings.filter(b => b.userId === userId)
    res.status(200).json(userBookings)
  } else if (req.method === 'POST') {
    // Create a new booking
    const { serviceId, date, time, notes } = req.body
    
    // Mock validation
    if (!serviceId || !date || !time) {
      return res.status(400).json({ error: 'Missing required fields' })
    }
    
    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      serviceId,
      userId: 'current-user-id', // Mock user ID
      date,
      time,
      notes: notes || '',
      status: 'confirmed',
      createdAt: new Date().toISOString()
    }
    
    bookings.push(newBooking)
    res.status(201).json(newBooking)
  } else {
    res.setHeader('Allow', ['GET', 'POST'])
    res.status(405).end(`Method ${req.method} Not Allowed`)
  }
}