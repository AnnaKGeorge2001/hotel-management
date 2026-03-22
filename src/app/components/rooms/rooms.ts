import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './rooms.html',
  styleUrl: './rooms.css',
})

export class Rooms 
{
  searchText: string = '';
  selectedStatus: string = 'All';
  statusOption: string[] = ['All', 'Available', 'Occupied', 'Maintanance'];

  showForm: boolean = false;

  newRoom = {
    number: '',
    type: 'Standard',
    price: '',
    status: 'Available'
  };

  rooms = [
    { number: '101', type: 'Standard',  price: 2500,  status: 'Available',   floor: 1 },
    { number: '102', type: 'Deluxe',    price: 4500,  status: 'Occupied',    floor: 1 },
    { number: '103', type: 'Suite',     price: 8000,  status: 'Available',   floor: 1 },
    { number: '104', type: 'Standard',  price: 2500,  status: 'Maintenance', floor: 1 },
    { number: '201', type: 'Deluxe',    price: 4500,  status: 'Occupied',    floor: 2 },
    { number: '202', type: 'Standard',  price: 2500,  status: 'Available',   floor: 2 },
    { number: '203', type: 'Suite',     price: 8000,  status: 'Occupied',    floor: 2 },
    { number: '204', type: 'Deluxe',    price: 4500,  status: 'Available',   floor: 2 },
    { number: '301', type: 'Standard',  price: 2500,  status: 'Available',   floor: 3 },
    { number: '302', type: 'Suite',     price: 8000,  status: 'Maintenance', floor: 3 },
    { number: '303', type: 'Deluxe',    price: 4500,  status: 'Occupied',    floor: 3 },
    { number: '304', type: 'Standard',  price: 2500,  status: 'Available',   floor: 3 },
  ];

  get filteredRooms() {
    return this.rooms.filter(room => {
      const matchesSearch = room.number.includes(this.searchText) ||
                            room.type.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesStatus = this.selectedStatus === 'All' || room.status === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
  }

  addRoom() {
    if (!this.newRoom.number || !this.newRoom.price) return;
    this.rooms.push({
      number: this.newRoom.number,
      type: this.newRoom.type,
      price: Number(this.newRoom.price),
      status: this.newRoom.status,
      floor: Math.floor(Number(this.newRoom.number) / 100)
    });
    this.newRoom = { number: '', type: 'Standard', price: '', status: 'Available' };
    this.showForm = false;
  }

  deleteRoom(number: string) {
    this.rooms = this.rooms.filter(r => r.number !== number);
  }

  toggleStatus(room: any) {
    const cycle: any = {
      'Available': 'Occupied',
      'Occupied': 'Maintenance',
      'Maintenance': 'Available'
    };
    room.status = cycle[room.status];
  }
    countByStatus(status: string) {
    return this.rooms.filter(r => r.status === status).length;
  }
}
