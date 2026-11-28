// Dummy showtimes + booked seats. Baad me API se replace karna.
export interface Show {
  id: string;
  time: string;
  hall: string;
  price: number;
}

export const shows: Show[] = [
  { id: 's1', time: '10:30 AM', hall: 'Screen 1', price: 180 },
  { id: 's2', time: '1:45 PM', hall: 'Screen 2', price: 220 },
  { id: 's3', time: '6:15 PM', hall: 'Screen 1', price: 260 },
  { id: 's4', time: '9:30 PM', hall: 'Screen 3', price: 300 },
];

export const bookedSeats = ['A3', 'A4', 'C5', 'D2', 'E6', 'E7'];