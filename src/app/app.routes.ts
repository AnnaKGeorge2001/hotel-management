import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Rooms } from './components/rooms/rooms';
import { Billing } from './components/billing/billing';
import { Guests } from './components/guests/guests';
import { Reports } from './components/reports/reports';
import { Settings } from './components/settings/settings';
import { Staff } from './components/staff/staff';

export const routes: Routes = [
  {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
  {path: 'dashboard', component: Dashboard},
  {path: 'rooms', component: Rooms},
  {path: 'billing', component: Billing},
  {path: 'guests', component: Guests},
  {path: 'reports', component: Reports},
  {path: 'settings', component: Settings},
  {path: 'staff', component: Staff},
];
