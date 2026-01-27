import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Services {

  constructor(private http: HttpClient) {}

  getDoctors(){
    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users');
  }
}
