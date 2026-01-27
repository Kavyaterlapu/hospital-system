import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Doctors} from './doctors/doctors';
import { Appointments } from './appointments/appointments';
import { AppointmentsList } from './appointments-list/appointments-list';


export const routes: Routes = [
{ path: '', component: Login},
{ path: 'doctors', component: Doctors },
{ path: 'appointments', component: Appointments },
{ path: 'appointments-list', component: AppointmentsList }
];