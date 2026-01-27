import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


@Component({
selector: 'app-appointment',
standalone: true,
imports: [CommonModule, FormsModule, RouterModule],
templateUrl: './appointments.html'
})
export class Appointments {
   name: string = '';
  date: string = '';
  time: string = '';
}