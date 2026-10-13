import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Beverages } from '../beverages';

@Injectable({
  providedIn: 'root',
})
export class BeveragesService {
  baseUrl: string = "http://localhost:5118/api/beverages";

  constructor(private http: HttpClient) { }

  getBeverages(): Observable<Beverages[]> {
    return this.http.get<Beverages[]>(this.baseUrl);
  }
  getBeverage(id: number): Observable<Beverages> {
    return this.http.get<Beverages>(`${this.baseUrl}/${id}`);
  }
  createBeverage(beverage: Beverages): Observable<any> {
    return this.http.post(this.baseUrl, beverage);
  }
  updateBeverage(beverage: Beverages): Observable<any> {
    return this.http.put(this.baseUrl, beverage);
  }
  deleteBeverage(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
