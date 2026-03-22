import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './billing.html',
  styleUrl: './billing.css'
})
export class Billing {

  // ── Search & Filter ──
  searchText: string = '';
  selectedStatus: string = 'All';
  statusOptions: string[] = ['All', 'Paid', 'Pending', 'Overdue'];

  // ── Form visibility ──
  showForm: boolean = false;

  // ── New Bill Form Data ──
  newBill = {
    guest: '',
    room: '',
    type: 'Deluxe',
    checkIn: '',
    checkOut: '',
    nights: 1,
    pricePerNight: 0,
    status: 'Pending'
  };

  // ── Bills List ──
  bills = [
    { id: 'B001', guest: 'Rahul Sharma',  room: '101', type: 'Deluxe',   checkIn: '2026-03-19', checkOut: '2026-03-22', nights: 3,  pricePerNight: 4500,  total: 13500, paid: 13500, status: 'Paid'    },
    { id: 'B002', guest: 'Priya Nair',    room: '205', type: 'Suite',    checkIn: '2026-03-19', checkOut: '2026-03-25', nights: 6,  pricePerNight: 8000,  total: 48000, paid: 0,     status: 'Pending' },
    { id: 'B003', guest: 'Arun Kumar',    room: '310', type: 'Standard', checkIn: '2026-03-20', checkOut: '2026-03-21', nights: 1,  pricePerNight: 2500,  total: 2500,  paid: 2500,  status: 'Paid'    },
    { id: 'B004', guest: 'Meena Pillai',  room: '402', type: 'Deluxe',   checkIn: '2026-03-18', checkOut: '2026-03-19', nights: 1,  pricePerNight: 4500,  total: 4500,  paid: 0,     status: 'Overdue' },
    { id: 'B005', guest: 'John Thomas',   room: '115', type: 'Standard', checkIn: '2026-03-20', checkOut: '2026-03-23', nights: 3,  pricePerNight: 2500,  total: 7500,  paid: 7500,  status: 'Paid'    },
    { id: 'B006', guest: 'Anjali Menon',  room: '203', type: 'Suite',    checkIn: '2026-03-17', checkOut: '2026-03-20', nights: 3,  pricePerNight: 8000,  total: 24000, paid: 0,     status: 'Overdue' },
    { id: 'B007', guest: 'Vikram Singh',  room: '301', type: 'Deluxe',   checkIn: '2026-03-21', checkOut: '2026-03-24', nights: 3,  pricePerNight: 4500,  total: 13500, paid: 0,     status: 'Pending' },
    { id: 'B008', guest: 'Divya Raj',     room: '104', type: 'Standard', checkIn: '2026-03-19', checkOut: '2026-03-22', nights: 3,  pricePerNight: 2500,  total: 7500,  paid: 7500,  status: 'Paid'    },
  ];

  // ── Filtered bills ──
  get filteredBills() {
    return this.bills.filter(bill => {
      const matchesSearch =
        bill.guest.toLowerCase().includes(this.searchText.toLowerCase()) ||
        bill.id.toLowerCase().includes(this.searchText.toLowerCase()) ||
        bill.room.includes(this.searchText);
      const matchesStatus =
        this.selectedStatus === 'All' || bill.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  // ── Revenue helpers ──
  getTotalRevenue(): number {
    return this.bills.reduce((sum, b) => sum + b.total, 0);
  }

  getTotalPaid(): number {
    return this.bills.reduce((sum, b) => sum + b.paid, 0);
  }

  getTotalPending(): number {
    return this.bills
      .filter(b => b.status === 'Pending')
      .reduce((sum, b) => sum + b.total, 0);
  }

  getTotalOverdue(): number {
    return this.bills
      .filter(b => b.status === 'Overdue')
      .reduce((sum, b) => sum + b.total, 0);
  }

  // ── Add Bill ──
  addBill() {
    if (!this.newBill.guest || !this.newBill.room || !this.newBill.checkIn || !this.newBill.checkOut) return;
    const total = this.newBill.nights * this.newBill.pricePerNight;
    this.bills.push({
      id: 'B' + String(this.bills.length + 1).padStart(3, '0'),
      guest: this.newBill.guest,
      room: this.newBill.room,
      type: this.newBill.type,
      checkIn: this.newBill.checkIn,
      checkOut: this.newBill.checkOut,
      nights: this.newBill.nights,
      pricePerNight: this.newBill.pricePerNight,
      total: total,
      paid: this.newBill.status === 'Paid' ? total : 0,
      status: this.newBill.status
    });
    this.newBill = { guest: '', room: '', type: 'Deluxe', checkIn: '', checkOut: '', nights: 1, pricePerNight: 0, status: 'Pending' };
    this.showForm = false;
  }

  // ── Mark as Paid ──
  markAsPaid(bill: any) {
    bill.status = 'Paid';
    bill.paid = bill.total;
  }

  // ── Delete Bill ──
  deleteBill(id: string) {
    this.bills = this.bills.filter(b => b.id !== id);
  }

  // ── Format date ──
  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  // ── Format currency ──
  formatCurrency(amount: number): string {
    return '₹' + amount.toLocaleString('en-IN');
  }
}