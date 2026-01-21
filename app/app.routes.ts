import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Doctors } from './doctors/doctors';
import { Appointments } from './appointments/appointments';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'doctors', component: Doctors },
  { path: 'appointments', component: Appointments }
];
