import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Services } from '../services';
import { Directives } from '../directives';


@Component({
selector: 'app-doctors',
standalone: true,
imports: [CommonModule, RouterModule, Directives],
templateUrl: './doctors.html'
})
export class Doctors implements OnInit {
doctors:any[] = [];
constructor(private api:Services){}


ngOnInit(){
this.api.getDoctors().subscribe((data: any[])=>{
this.doctors = data;
})
}
}