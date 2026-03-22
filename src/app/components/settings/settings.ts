import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [MatIconModule, FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings{

  // ── Active Tab ──
  activeTab: string = 'hotel';

  tabs = [
    { key: 'hotel',   label: 'Hotel Info',  icon: 'business'       },
    { key: 'rooms',   label: 'Rooms',       icon: 'hotel'          },
    { key: 'billing', label: 'Billing',     icon: 'receipt'        },
    { key: 'system',  label: 'System',      icon: 'settings_suggest'},
  ];

  // ── Save state ──
  saved: boolean = false;

  // ── Hotel Info Settings ──
  hotelInfo = {
    name:        'Grand Horizon Hotel',
    tagline:     'Where Comfort Meets Luxury',
    address:     '42, MG Road, Thrissur, Kerala - 680001',
    phone:       '+91 98765 43210',
    email:       'info@grandhorizon.com',
    website:     'www.grandhorizon.com',
    starRating:  '4',
    totalRooms:  '120',
  };

  // ── Room Settings ──
  roomSettings = {
    checkInTime:       '14:00',
    checkOutTime:      '11:00',
    standardPrice:     '2500',
    deluxePrice:       '4500',
    suitePrice:        '8000',
    extraBedCharge:    '800',
    cancellationHours: '24',
    maxOccupancy:      '3',
  };

  // ── Billing Settings ──
  billingSettings = {
    currency:       'INR (₹)',
    taxRate:        '18',
    serviceCharge:  '10',
    advancePercent: '30',
    lateFee:        '500',
    invoicePrefix:  'B',
    paymentMethods: {
      cash:   true,
      card:   true,
      upi:    true,
      online: false,
    }
  };

  // ── System Settings ──
  systemSettings = {
    language:          'English',
    dateFormat:        'DD/MM/YYYY',
    timeFormat:        '12 Hour',
    emailNotifications: true,
    smsNotifications:   false,
    autoBackup:         true,
    darkMode:           false,
    sessionTimeout:    '30',
  };

  // ── Save Settings ──
  saveSettings() {
    this.saved = true;
    setTimeout(() => {
      this.saved = false;
    }, 3000);
  }
}