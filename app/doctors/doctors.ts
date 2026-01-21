import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Available } from '../available';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, Available],
  templateUrl: './doctors.html'
})
export class Doctors {
  doctors = [
    { name: 'Dr. Sharma', specialization: 'Cardiologist', available: true },
    { name: 'Dr. Rao', specialization: 'Neurologist', available: false },
    { name: 'Dr. Mehta', specialization: 'Orthopedic', available: true }
  ];
}
