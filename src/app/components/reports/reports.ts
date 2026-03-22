import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports {

  // ── Selected Period ──
  selectedPeriod: string = 'This Month';
  periodOptions: string[] = ['This Month', 'Last Month', 'This Year'];

  // ── Summary Stats ──
  summaryStats = [
    { title: 'Total Revenue',    value: '₹2,84,500', icon: 'currency_rupee', color: '#1a237e', bg: '#e8eaf6', change: '+12%', up: true  },
    { title: 'Occupancy Rate',   value: '78%',        icon: 'hotel',          color: '#2e7d32', bg: '#e8f5e9', change: '+5%',  up: true  },
    { title: 'Total Guests',     value: '124',        icon: 'people',         color: '#e65100', bg: '#fff3e0', change: '-3%',  up: false },
    { title: 'Avg Revenue/Night',value: '₹4,250',    icon: 'trending_up',    color: '#880e4f', bg: '#fce4ec', change: '+8%',  up: true  },
  ];

  // ── Revenue by Room Type ──
  revenueByType = [
    { type: 'Suite',    revenue: 128000, bookings: 16, color: '#1a237e' },
    { type: 'Deluxe',  revenue: 103500, bookings: 23, color: '#283593' },
    { type: 'Standard',revenue: 53000,  bookings: 21, color: '#3949ab' },
  ];

  // ── Bookings by Status ──
  bookingsByStatus = [
    { status: 'Checked In',  count: 42, color: '#2e7d32', bg: '#e8f5e9' },
    { status: 'Checked Out', count: 67, color: '#880e4f', bg: '#fce4ec' },
    { status: 'Booked',      count: 15, color: '#0d47a1', bg: '#e3f2fd' },
    { status: 'Cancelled',   count: 8,  color: '#c62828', bg: '#ffebee' },
  ];

  // ── Monthly Revenue Data ──
  monthlyData = [
    { month: 'October',  revenue: 198000, guests: 89,  occupancy: 65 },
    { month: 'November', revenue: 215000, guests: 97,  occupancy: 70 },
    { month: 'December', revenue: 312000, guests: 143, occupancy: 92 },
    { month: 'January',  revenue: 276000, guests: 121, occupancy: 84 },
    { month: 'February', revenue: 243000, guests: 108, occupancy: 76 },
    { month: 'March',    revenue: 284500, guests: 124, occupancy: 78 },
  ];

  // ── Top Performing Rooms ──
  topRooms = [
    { number: '203', type: 'Suite',    revenue: 48000, bookings: 6, occupancy: 95 },
    { number: '205', type: 'Suite',    revenue: 40000, bookings: 5, occupancy: 88 },
    { number: '102', type: 'Deluxe',   revenue: 27000, bookings: 6, occupancy: 85 },
    { number: '301', type: 'Deluxe',   revenue: 22500, bookings: 5, occupancy: 80 },
    { number: '101', type: 'Standard', revenue: 15000, bookings: 6, occupancy: 75 },
  ];

  // ── Max revenue for bar chart scaling ──
  get maxRevenue(): number {
    return Math.max(...this.revenueByType.map(r => r.revenue));
  }

  get maxMonthlyRevenue(): number {
    return Math.max(...this.monthlyData.map(m => m.revenue));
  }

  get totalBookings(): number {
    return this.bookingsByStatus.reduce((sum, b) => sum + b.count, 0);
  }

  // ── Bar width percentage ──
  getBarWidth(value: number, max: number): string {
    return Math.round((value / max) * 100) + '%';
  }

  // ── Format currency ──
  formatCurrency(amount: number): string {
    return '₹' + amount.toLocaleString('en-IN');
  }
}