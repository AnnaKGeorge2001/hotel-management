import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-guests',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './guests.html',
  styleUrl: './guests.css',
})
export class Guests {
  searchText: string = '';
  selectedStatus: string = 'All';
  statusOption: string[] = ['All', 'Checked In', 'Checked Out', 'Booked'] ;

  showForm: boolean = false;

  newGuest = {
    name: '',
    phone: '',
    email: '',
    room: '',
    type: 'Deluxe',
    checkIn: '',
    checkOut: '',
    status: 'Booked'
  };

  guests = [
    {id: 1, name: 'Rahul Sharma', phone:'9856342311', email: 'rahulsharma@gmail.com', room: '101', type: 'Deluxe', checkIn: '2026-03-19', checkOut: '2026-03-22', status: 'Checked In' },
    { id: 2,  name: 'Priya Nair',    phone: '9845612378', email: 'priya@email.com',  room: '205', type: 'Suite',    checkIn: '2026-03-19', checkOut: '2026-03-25', status: 'Checked In'  },
    { id: 3,  name: 'Arun Kumar',    phone: '9712345678', email: 'arun@email.com',   room: '310', type: 'Standard', checkIn: '2026-03-20', checkOut: '2026-03-21', status: 'Booked'      },
    { id: 4,  name: 'Meena Pillai',  phone: '9632587410', email: 'meena@email.com',  room: '402', type: 'Deluxe',   checkIn: '2026-03-18', checkOut: '2026-03-19', status: 'Checked Out' },
    { id: 5,  name: 'John Thomas',   phone: '9551234567', email: 'john@email.com',   room: '115', type: 'Standard', checkIn: '2026-03-20', checkOut: '2026-03-23', status: 'Booked'      },
    { id: 6,  name: 'Anjali Menon',  phone: '9447896321', email: 'anjali@email.com', room: '203', type: 'Suite',    checkIn: '2026-03-17', checkOut: '2026-03-20', status: 'Checked Out' },
    { id: 7,  name: 'Vikram Singh',  phone: '9388741256', email: 'vikram@email.com', room: '301', type: 'Deluxe',   checkIn: '2026-03-21', checkOut: '2026-03-24', status: 'Booked'      },
    { id: 8,  name: 'Divya Raj',     phone: '9274563180', email: 'divya@email.com',  room: '104', type: 'Standard', checkIn: '2026-03-19', checkOut: '2026-03-22', status: 'Checked In'  },
  ];
  
  get filteredGuests() {
    return this.guests.filter(guests=> {
      const matchesSearch = guests.name.toLowerCase().includes(this.searchText.toLowerCase()) || guests.phone.includes(this.searchText) || guests.room.includes(this.searchText);
      const matchesStatus = this.selectedStatus === 'All' || guests.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  countByStatus(status:string){
    return this.guests.filter(g=> g.status === status).length
  }

  addGuest(){
    if(!this.newGuest.name || this.newGuest.room || !this.newGuest.checkIn || this.newGuest.checkOut) return;
    this.guests.push({
      id: this.guests.length + 1,
      name: this.newGuest.name,
      phone: this.newGuest.phone,
      email: this.newGuest.email,
      room: this.newGuest.room,
      type: this.newGuest.phone,
      checkIn: this.newGuest.checkIn,
      checkOut: this.newGuest.checkOut,
      status: this.newGuest.status
    });
    this.newGuest = {name: '', phone: '', email: '', room: '', type: 'Deluxe', checkIn: '', checkOut: '', status: 'Booked'};
    this.showForm = false;
  }

  deleteGuest(id:number){
    this.guests = this.guests.filter(g => g.id !== id);
  }

  checkoutGuest(guests:any){
    guests.status = "Checked Out";
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }
}
