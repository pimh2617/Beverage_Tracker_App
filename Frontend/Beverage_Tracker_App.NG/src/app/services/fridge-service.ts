import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Fridge } from '../fridge';

@Injectable({
  providedIn: 'root',
})
export class FridgeService {
  baseUrl: string = "http://localhost:5118/api/fridge";

  constructor(private http: HttpClient) { }

  getFridges(): Observable<Fridge[]> {
    return this.http.get<Fridge[]>(this.baseUrl);
  }
  getFridge(id: number): Observable<Fridge> {
    return this.http.get<Fridge>(`${this.baseUrl}/${id}`);
  }
  createFridge(fridge: Fridge): Observable<any> {
    return this.http.post(this.baseUrl, fridge);
  }
  updateFridge(fridge: Fridge): Observable<any> {
    return this.http.put(this.baseUrl, fridge);
  }
  deleteFridge(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
