import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Drinks } from '../model/drinks';

@Injectable({
  providedIn: 'root'
})
export class DrinksService {
private url="http://localhost:8086/api/v1/get"
private baseurl="http://localhost:8086/api/v1/drink"
  constructor(private http:HttpClient) { }
  adddetails():Observable<Drinks[]>{
    return this.http.get<Drinks[]>(this.url)
  }
  adddrink(user:Drinks):Observable<Drinks>{
  return this.http.post<Drinks>(`${this.baseurl}`,user)

}

}
