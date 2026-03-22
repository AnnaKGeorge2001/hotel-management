import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff {
  searchText: string = '';
  selectedRole: string = 'All';
  roleOptions: string[] = ['All', 'Manager', 'Receptionist', 'Housekeeping', 'Security', 'Chef', 'Waiter', 'Maintanence'] ;

  showForm: boolean = false;

  newStaff = {
    name: '',
    role: 'Receptionist',
    phone: '',
    email: '',
    shift: 'Morning',
    salary: '',
    status: 'Active'
  };

  staffList = [
    { id: 1,  name: 'Rajan Pillai',   role: 'Manager',        phone: '9876501234', email: 'rajan@hotel.com',   shift: 'Morning',   salary: 55000, status: 'Active'   },
    { id: 2,  name: 'Suma Nair',      role: 'Receptionist',   phone: '9845698741', email: 'suma@hotel.com',    shift: 'Morning',   salary: 28000, status: 'Active'   },
    { id: 3,  name: 'Binu Thomas',    role: 'Housekeeping',   phone: '9712364589', email: 'binu@hotel.com',    shift: 'Morning',   salary: 22000, status: 'Day Off'  },
    { id: 4,  name: 'Ajay Sharma',    role: 'Security',       phone: '9632145870', email: 'ajay@hotel.com',    shift: 'Night',     salary: 25000, status: 'Active'   },
    { id: 5,  name: 'Lekha Menon',    role: 'Receptionist',   phone: '9551478523', email: 'lekha@hotel.com',   shift: 'Evening',   salary: 28000, status: 'Active'   },
    { id: 6,  name: 'Manoj Kumar',    role: 'Chef',           phone: '9447852361', email: 'manoj@hotel.com',   shift: 'Morning',   salary: 40000, status: 'Active'   },
    { id: 7,  name: 'Divya Raj',      role: 'Waiter',         phone: '9388521476', email: 'divya@hotel.com',   shift: 'Evening',   salary: 20000, status: 'Active'   },
    { id: 8,  name: 'Suresh Babu',    role: 'Maintenance',    phone: '9274163850', email: 'suresh@hotel.com',  shift: 'Morning',   salary: 23000, status: 'On Leave' },
    { id: 9,  name: 'Anitha George',  role: 'Housekeeping',   phone: '9165274830', email: 'anitha@hotel.com',  shift: 'Evening',   salary: 22000, status: 'Active'   },
    { id: 10, name: 'Pradeep Nair',   role: 'Security',       phone: '9056183724', email: 'pradeep@hotel.com', shift: 'Night',     salary: 25000, status: 'Active'   },
  ];
  
  get filteredStaffs() {
    return this.staffList.filter(staff=> {
      const matchesSearch = staff.name.toLowerCase().includes(this.searchText.toLowerCase()) || staff.phone.includes(this.searchText) || staff.role.includes(this.searchText);
      const matchesRole = this.selectedRole === 'All' || staff.role === this.selectedRole ;
      return matchesSearch && matchesRole;
    });
  }

  countByStatus(status:string){
    return this.staffList.filter(s=> s.status === status).length
  }

  countByRole(role:string){
    return this.staffList.filter(s=> s.role === role).length
  }

  addStaff(){
    if(!this.newStaff.name || this.newStaff.role || !this.newStaff.phone || this.newStaff.salary) return;
    this.staffList.push({
      id: this.staffList.length + 1,
      name: this.newStaff.name,
      role: this.newStaff.role,
      phone: this.newStaff.phone,
      email: this.newStaff.email,
      shift: this.newStaff.shift,
      salary: Number(this.newStaff.salary),
      status: this.newStaff.status
    });
    this.newStaff = {name: '', role: 'Receptionist', phone: '', email: '', shift: 'Morning', salary: '', status: 'Active'};
    this.showForm = false;
  }

  deleteStaff(id:number){
    this.staffList = this.staffList.filter(s => s.id !== id);
  }

   toggleStatus(staff: any) {
    staff.status = staff.status === 'Active' ? 'Day Off' : 'Active';
   } 
   
    getRoleIcon(role: string): string {
    const icons: any = {
      'Manager':       'manage_accounts',
      'Receptionist':  'support_agent',
      'Housekeeping':  'cleaning_services',
      'Security':      'security',
      'Chef':          'restaurant',
      'Waiter':        'room_service',
      'Maintenance':   'build'
    };
    return icons[role] || 'person';
  }

  // ── Shift icon helper ──
  getShiftIcon(shift: string): string {
    const icons: any = {
      'Morning': 'wb_sunny',
      'Evening': 'wb_twilight',
      'Night':   'nights_stay'
    };
    return icons[shift] || 'schedule';
  }
}
  