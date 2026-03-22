import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  stats = [
    {
      title: 'Total Rooms',
      value: '120',
      icon: 'hotel',
      color: '#1a237e',
      bg: '#e8eaf6'
    },
    {
      title: 'Occupied Rooms',
      value: '87',
      icon: 'king_bed',
      color: '#b71c1c',
      bg: '#ffebee'
    },
    {
      title: 'Available Rooms',
      value: '33',
      icon: 'check_circle',
      color: '#1b5e20',
      bg: '#e8f5e9'
    },
    {
      title: 'Guests Today',
      value: '42',
      icon: 'people',
      color: '#e65100',
      bg: '#fff3e0'
    },
    {
      title: 'Check-ins Today',
      value: '12',
      icon: 'login',
      color: '#006064',
      bg: '#e0f7fa'
    },
    {
      title: 'Check-outs Today',
      value: '8',
      icon: 'logout',
      color: '#4a148c',
      bg: '#f3e5f5'
    },
    {
      title: 'Revenue Today',
      value: '₹48,200',
      icon: 'currency_rupee',
      color: '#1b5e20',
      bg: '#e8f5e9'
    },
    {
      title: 'Pending Payments',
      value: '₹12,500',
      icon: 'pending',
      color: '#b71c1c',
      bg: '#ffebee'
    }
  ];

  recentBookings = [
    { guest: 'Rahul Sharma', room: '101', type: 'Deluxe', checkIn: '19 Mar', checkOut: '22 Mar', status: 'Checked In' },
    { guest: 'Priya Nair', room: '205', type: 'Suite', checkIn: '19 Mar', checkOut: '25 Mar', status: 'Checked In' },
    { guest: 'Arun Kumar', room: '310', type: 'Standard', checkIn: '20 Mar', checkOut: '21 Mar', status: 'Booked' },
    { guest: 'Meena Pillai', room: '402', type: 'Deluxe', checkIn: '18 Mar', checkOut: '19 Mar', status: 'Checked Out' },
    { guest: 'John Thomas', room: '115', type: 'Standard', checkIn: '20 Mar', checkOut: '23 Mar', status: 'Booked' },
  ];
}
